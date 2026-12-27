#!/usr/bin/env bun
// @bun

// cli/main.ts
import { homedir as homedir2 } from "os";
import { resolve as resolve3 } from "path";

// node_modules/commander/lib/error.js
class CommanderError extends Error {
  constructor(exitCode, code, message) {
    super(message);
    Error.captureStackTrace(this, this.constructor);
    this.name = this.constructor.name;
    this.code = code;
    this.exitCode = exitCode;
    this.nestedError = undefined;
  }
}

class InvalidArgumentError extends CommanderError {
  constructor(message) {
    super(1, "commander.invalidArgument", message);
    Error.captureStackTrace(this, this.constructor);
    this.name = this.constructor.name;
  }
}

// node_modules/commander/lib/argument.js
class Argument {
  constructor(name, description) {
    this.description = description || "";
    this.variadic = false;
    this.parseArg = undefined;
    this.defaultValue = undefined;
    this.defaultValueDescription = undefined;
    this.argChoices = undefined;
    switch (name[0]) {
      case "<":
        this.required = true;
        this._name = name.slice(1, -1);
        break;
      case "[":
        this.required = false;
        this._name = name.slice(1, -1);
        break;
      default:
        this.required = true;
        this._name = name;
        break;
    }
    if (this._name.endsWith("...")) {
      this.variadic = true;
      this._name = this._name.slice(0, -3);
    }
  }
  name() {
    return this._name;
  }
  _collectValue(value, previous) {
    if (previous === this.defaultValue || !Array.isArray(previous)) {
      return [value];
    }
    previous.push(value);
    return previous;
  }
  default(value, description) {
    this.defaultValue = value;
    this.defaultValueDescription = description;
    return this;
  }
  argParser(fn) {
    this.parseArg = fn;
    return this;
  }
  choices(values) {
    this.argChoices = values.slice();
    this.parseArg = (arg, previous) => {
      if (!this.argChoices.includes(arg)) {
        throw new InvalidArgumentError(`Allowed choices are ${this.argChoices.join(", ")}.`);
      }
      if (this.variadic) {
        return this._collectValue(arg, previous);
      }
      return arg;
    };
    return this;
  }
  argRequired() {
    this.required = true;
    return this;
  }
  argOptional() {
    this.required = false;
    return this;
  }
}
function humanReadableArgName(arg) {
  const nameOutput = arg.name() + (arg.variadic === true ? "..." : "");
  return arg.required ? "<" + nameOutput + ">" : "[" + nameOutput + "]";
}

// node_modules/commander/lib/command.js
import { EventEmitter } from "events";
import childProcess from "child_process";
import path from "path";
import fs from "fs";
import process2 from "process";
import { stripVTControlCharacters as stripVTControlCharacters2 } from "util";

// node_modules/commander/lib/help.js
import { stripVTControlCharacters } from "util";

class Help {
  constructor() {
    this.helpWidth = undefined;
    this.minWidthToWrap = 40;
    this.sortSubcommands = false;
    this.sortOptions = false;
    this.showGlobalOptions = false;
  }
  prepareContext(contextOptions) {
    this.helpWidth = this.helpWidth ?? contextOptions.helpWidth ?? 80;
  }
  visibleCommands(cmd) {
    const visibleCommands = cmd.commands.filter((cmd) => !cmd._hidden);
    const helpCommand = cmd._getHelpCommand();
    if (helpCommand && !helpCommand._hidden) {
      visibleCommands.push(helpCommand);
    }
    if (this.sortSubcommands) {
      visibleCommands.sort((a, b) => {
        return a.name().localeCompare(b.name());
      });
    }
    return visibleCommands;
  }
  compareOptions(a, b) {
    const getSortKey = (option) => {
      return option.short ? option.short.replace(/^-/, "") : option.long.replace(/^--/, "");
    };
    return getSortKey(a).localeCompare(getSortKey(b));
  }
  visibleOptions(cmd) {
    const visibleOptions = cmd.options.filter((option) => !option.hidden);
    const helpOption = cmd._getHelpOption();
    if (helpOption && !helpOption.hidden) {
      const removeShort = helpOption.short && cmd._findOption(helpOption.short);
      const removeLong = helpOption.long && cmd._findOption(helpOption.long);
      if (!removeShort && !removeLong) {
        visibleOptions.push(helpOption);
      } else if (helpOption.long && !removeLong) {
        visibleOptions.push(cmd.createOption(helpOption.long, helpOption.description).helpGroup(helpOption.helpGroupHeading));
      } else if (helpOption.short && !removeShort) {
        visibleOptions.push(cmd.createOption(helpOption.short, helpOption.description).helpGroup(helpOption.helpGroupHeading));
      }
    }
    if (this.sortOptions) {
      visibleOptions.sort(this.compareOptions);
    }
    return visibleOptions;
  }
  visibleGlobalOptions(cmd) {
    if (!this.showGlobalOptions)
      return [];
    const globalOptions = [];
    for (let ancestorCmd = cmd.parent;ancestorCmd; ancestorCmd = ancestorCmd.parent) {
      const visibleOptions = ancestorCmd.options.filter((option) => !option.hidden);
      globalOptions.push(...visibleOptions);
    }
    if (this.sortOptions) {
      globalOptions.sort(this.compareOptions);
    }
    return globalOptions;
  }
  visibleArguments(cmd) {
    if (cmd._argsDescription) {
      cmd.registeredArguments.forEach((argument) => {
        argument.description = argument.description || cmd._argsDescription[argument.name()] || "";
      });
    }
    if (cmd.registeredArguments.find((argument) => argument.description)) {
      return cmd.registeredArguments;
    }
    return [];
  }
  subcommandTerm(cmd) {
    const args = cmd.registeredArguments.map((arg) => humanReadableArgName(arg)).join(" ");
    return cmd._name + (cmd._aliases[0] ? "|" + cmd._aliases[0] : "") + (cmd.options.length ? " [options]" : "") + (args ? " " + args : "");
  }
  optionTerm(option) {
    return option.flags;
  }
  argumentTerm(argument) {
    return argument.name();
  }
  longestSubcommandTermLength(cmd, helper) {
    return helper.visibleCommands(cmd).reduce((max, command) => {
      return Math.max(max, this.displayWidth(helper.styleSubcommandTerm(helper.subcommandTerm(command))));
    }, 0);
  }
  longestOptionTermLength(cmd, helper) {
    return helper.visibleOptions(cmd).reduce((max, option) => {
      return Math.max(max, this.displayWidth(helper.styleOptionTerm(helper.optionTerm(option))));
    }, 0);
  }
  longestGlobalOptionTermLength(cmd, helper) {
    return helper.visibleGlobalOptions(cmd).reduce((max, option) => {
      return Math.max(max, this.displayWidth(helper.styleOptionTerm(helper.optionTerm(option))));
    }, 0);
  }
  longestArgumentTermLength(cmd, helper) {
    return helper.visibleArguments(cmd).reduce((max, argument) => {
      return Math.max(max, this.displayWidth(helper.styleArgumentTerm(helper.argumentTerm(argument))));
    }, 0);
  }
  commandUsage(cmd) {
    let cmdName = cmd._name;
    if (cmd._aliases[0]) {
      cmdName = cmdName + "|" + cmd._aliases[0];
    }
    let ancestorCmdNames = "";
    for (let ancestorCmd = cmd.parent;ancestorCmd; ancestorCmd = ancestorCmd.parent) {
      ancestorCmdNames = ancestorCmd.name() + " " + ancestorCmdNames;
    }
    return ancestorCmdNames + cmdName + " " + cmd.usage();
  }
  commandDescription(cmd) {
    return cmd.description();
  }
  subcommandDescription(cmd) {
    return cmd.summary() || cmd.description();
  }
  optionDescription(option) {
    const extraInfo = [];
    if (option.argChoices) {
      extraInfo.push(`choices: ${option.argChoices.map((choice) => JSON.stringify(choice)).join(", ")}`);
    }
    if (option.defaultValue !== undefined) {
      const showDefault = option.required || option.optional || option.isBoolean() && typeof option.defaultValue === "boolean";
      if (showDefault) {
        extraInfo.push(`default: ${option.defaultValueDescription || JSON.stringify(option.defaultValue)}`);
      }
    }
    if (option.presetArg !== undefined && option.optional) {
      extraInfo.push(`preset: ${JSON.stringify(option.presetArg)}`);
    }
    if (option.envVar !== undefined) {
      extraInfo.push(`env: ${option.envVar}`);
    }
    if (extraInfo.length > 0) {
      const extraDescription = `(${extraInfo.join(", ")})`;
      if (option.description) {
        return `${option.description} ${extraDescription}`;
      }
      return extraDescription;
    }
    return option.description;
  }
  argumentDescription(argument) {
    const extraInfo = [];
    if (argument.argChoices) {
      extraInfo.push(`choices: ${argument.argChoices.map((choice) => JSON.stringify(choice)).join(", ")}`);
    }
    if (argument.defaultValue !== undefined) {
      extraInfo.push(`default: ${argument.defaultValueDescription || JSON.stringify(argument.defaultValue)}`);
    }
    if (extraInfo.length > 0) {
      const extraDescription = `(${extraInfo.join(", ")})`;
      if (argument.description) {
        return `${argument.description} ${extraDescription}`;
      }
      return extraDescription;
    }
    return argument.description;
  }
  formatItemList(heading, items, helper) {
    if (items.length === 0)
      return [];
    return [helper.styleTitle(heading), ...items, ""];
  }
  groupItems(unsortedItems, visibleItems, getGroup) {
    const result = new Map;
    unsortedItems.forEach((item) => {
      const group = getGroup(item);
      if (!result.has(group))
        result.set(group, []);
    });
    visibleItems.forEach((item) => {
      const group = getGroup(item);
      if (!result.has(group)) {
        result.set(group, []);
      }
      result.get(group).push(item);
    });
    return result;
  }
  formatHelp(cmd, helper) {
    const termWidth = helper.padWidth(cmd, helper);
    const helpWidth = helper.helpWidth ?? 80;
    function callFormatItem(term, description) {
      return helper.formatItem(term, termWidth, description, helper);
    }
    let output = [
      `${helper.styleTitle("Usage:")} ${helper.styleUsage(helper.commandUsage(cmd))}`,
      ""
    ];
    const commandDescription = helper.commandDescription(cmd);
    if (commandDescription.length > 0) {
      output = output.concat([
        helper.boxWrap(helper.styleCommandDescription(commandDescription), helpWidth),
        ""
      ]);
    }
    const argumentList = helper.visibleArguments(cmd).map((argument) => {
      return callFormatItem(helper.styleArgumentTerm(helper.argumentTerm(argument)), helper.styleArgumentDescription(helper.argumentDescription(argument)));
    });
    output = output.concat(this.formatItemList("Arguments:", argumentList, helper));
    const optionGroups = this.groupItems(cmd.options, helper.visibleOptions(cmd), (option) => option.helpGroupHeading ?? "Options:");
    optionGroups.forEach((options, group) => {
      const optionList = options.map((option) => {
        return callFormatItem(helper.styleOptionTerm(helper.optionTerm(option)), helper.styleOptionDescription(helper.optionDescription(option)));
      });
      output = output.concat(this.formatItemList(group, optionList, helper));
    });
    if (helper.showGlobalOptions) {
      const globalOptionList = helper.visibleGlobalOptions(cmd).map((option) => {
        return callFormatItem(helper.styleOptionTerm(helper.optionTerm(option)), helper.styleOptionDescription(helper.optionDescription(option)));
      });
      output = output.concat(this.formatItemList("Global Options:", globalOptionList, helper));
    }
    const commandGroups = this.groupItems(cmd.commands, helper.visibleCommands(cmd), (sub) => sub.helpGroup() || "Commands:");
    commandGroups.forEach((commands, group) => {
      const commandList = commands.map((sub) => {
        return callFormatItem(helper.styleSubcommandTerm(helper.subcommandTerm(sub)), helper.styleSubcommandDescription(helper.subcommandDescription(sub)));
      });
      output = output.concat(this.formatItemList(group, commandList, helper));
    });
    return output.join(`
`);
  }
  displayWidth(str) {
    return stripVTControlCharacters(str).length;
  }
  styleTitle(str) {
    return str;
  }
  styleUsage(str) {
    return str.split(" ").map((word) => {
      if (word === "[options]")
        return this.styleOptionText(word);
      if (word === "[command]")
        return this.styleSubcommandText(word);
      if (word[0] === "[" || word[0] === "<")
        return this.styleArgumentText(word);
      return this.styleCommandText(word);
    }).join(" ");
  }
  styleCommandDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleOptionDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleSubcommandDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleArgumentDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleDescriptionText(str) {
    return str;
  }
  styleOptionTerm(str) {
    return this.styleOptionText(str);
  }
  styleSubcommandTerm(str) {
    return str.split(" ").map((word) => {
      if (word === "[options]")
        return this.styleOptionText(word);
      if (word[0] === "[" || word[0] === "<")
        return this.styleArgumentText(word);
      return this.styleSubcommandText(word);
    }).join(" ");
  }
  styleArgumentTerm(str) {
    return this.styleArgumentText(str);
  }
  styleOptionText(str) {
    return str;
  }
  styleArgumentText(str) {
    return str;
  }
  styleSubcommandText(str) {
    return str;
  }
  styleCommandText(str) {
    return str;
  }
  padWidth(cmd, helper) {
    return Math.max(helper.longestOptionTermLength(cmd, helper), helper.longestGlobalOptionTermLength(cmd, helper), helper.longestSubcommandTermLength(cmd, helper), helper.longestArgumentTermLength(cmd, helper));
  }
  preformatted(str) {
    return /\n[^\S\r\n]/.test(str);
  }
  formatItem(term, termWidth, description, helper) {
    const itemIndent = 2;
    const itemIndentStr = " ".repeat(itemIndent);
    if (!description)
      return itemIndentStr + term;
    const paddedTerm = term.padEnd(termWidth + term.length - helper.displayWidth(term));
    const spacerWidth = 2;
    const helpWidth = this.helpWidth ?? 80;
    const remainingWidth = helpWidth - termWidth - spacerWidth - itemIndent;
    let formattedDescription;
    if (remainingWidth < this.minWidthToWrap || helper.preformatted(description)) {
      formattedDescription = description;
    } else {
      const wrappedDescription = helper.boxWrap(description, remainingWidth);
      formattedDescription = wrappedDescription.replace(/\n/g, `
` + " ".repeat(termWidth + spacerWidth));
    }
    return itemIndentStr + paddedTerm + " ".repeat(spacerWidth) + formattedDescription.replace(/\n/g, `
${itemIndentStr}`);
  }
  boxWrap(str, width) {
    if (width < this.minWidthToWrap)
      return str;
    const rawLines = str.split(/\r\n|\n/);
    const chunkPattern = /[\s]*[^\s]+/g;
    const wrappedLines = [];
    rawLines.forEach((line) => {
      const chunks = line.match(chunkPattern);
      if (chunks === null) {
        wrappedLines.push("");
        return;
      }
      let sumChunks = [chunks.shift()];
      let sumWidth = this.displayWidth(sumChunks[0]);
      chunks.forEach((chunk) => {
        const visibleWidth = this.displayWidth(chunk);
        if (sumWidth + visibleWidth <= width) {
          sumChunks.push(chunk);
          sumWidth += visibleWidth;
          return;
        }
        wrappedLines.push(sumChunks.join(""));
        const nextChunk = chunk.trimStart();
        sumChunks = [nextChunk];
        sumWidth = this.displayWidth(nextChunk);
      });
      wrappedLines.push(sumChunks.join(""));
    });
    return wrappedLines.join(`
`);
  }
}

// node_modules/commander/lib/option.js
class Option {
  constructor(flags, description) {
    this.flags = flags;
    this.description = description || "";
    this.required = flags.includes("<");
    this.optional = flags.includes("[");
    this.variadic = /\p{ID_Continue}\.\.\.[>\]]$/u.test(flags);
    this.mandatory = false;
    const optionFlags = splitOptionFlags(flags);
    this.short = optionFlags.shortFlag;
    this.long = optionFlags.longFlag;
    this.negate = false;
    if (this.long) {
      this.negate = this.long.startsWith("--no-");
    }
    this.defaultValue = undefined;
    this.defaultValueDescription = undefined;
    this.presetArg = undefined;
    this.envVar = undefined;
    this.parseArg = undefined;
    this.hidden = false;
    this.argChoices = undefined;
    this.conflictsWith = [];
    this.implied = undefined;
    this.helpGroupHeading = undefined;
  }
  default(value, description) {
    this.defaultValue = value;
    this.defaultValueDescription = description;
    return this;
  }
  preset(arg) {
    this.presetArg = arg;
    return this;
  }
  conflicts(names) {
    this.conflictsWith = this.conflictsWith.concat(names);
    return this;
  }
  implies(impliedOptionValues) {
    let newImplied = impliedOptionValues;
    if (typeof impliedOptionValues === "string") {
      newImplied = { [impliedOptionValues]: true };
    }
    this.implied = Object.assign(this.implied || {}, newImplied);
    return this;
  }
  env(name) {
    this.envVar = name;
    return this;
  }
  argParser(fn) {
    this.parseArg = fn;
    return this;
  }
  makeOptionMandatory(mandatory = true) {
    this.mandatory = !!mandatory;
    return this;
  }
  hideHelp(hide = true) {
    this.hidden = !!hide;
    return this;
  }
  _collectValue(value, previous) {
    if (previous === this.defaultValue || !Array.isArray(previous)) {
      return [value];
    }
    previous.push(value);
    return previous;
  }
  choices(values) {
    this.argChoices = values.slice();
    this.parseArg = (arg, previous) => {
      if (!this.argChoices.includes(arg)) {
        throw new InvalidArgumentError(`Allowed choices are ${this.argChoices.join(", ")}.`);
      }
      if (this.variadic) {
        return this._collectValue(arg, previous);
      }
      return arg;
    };
    return this;
  }
  name() {
    if (this.long) {
      return this.long.replace(/^--/, "");
    }
    return this.short.replace(/^-/, "");
  }
  attributeName() {
    if (this.negate) {
      return camelcase(this.name().replace(/^no-/, ""));
    }
    return camelcase(this.name());
  }
  helpGroup(heading) {
    this.helpGroupHeading = heading;
    return this;
  }
  is(arg) {
    return this.short === arg || this.long === arg;
  }
  isBoolean() {
    return !this.required && !this.optional && !this.negate;
  }
}

class DualOptions {
  constructor(options) {
    this.positiveOptions = new Map;
    this.negativeOptions = new Map;
    this.dualOptions = new Set;
    options.forEach((option) => {
      if (option.negate) {
        this.negativeOptions.set(option.attributeName(), option);
      } else {
        this.positiveOptions.set(option.attributeName(), option);
      }
    });
    this.negativeOptions.forEach((value, key) => {
      if (this.positiveOptions.has(key)) {
        this.dualOptions.add(key);
      }
    });
  }
  valueFromOption(value, option) {
    const optionKey = option.attributeName();
    if (!this.dualOptions.has(optionKey))
      return true;
    const preset = this.negativeOptions.get(optionKey).presetArg;
    const negativeValue = preset !== undefined ? preset : false;
    return option.negate === (negativeValue === value);
  }
}
function camelcase(str) {
  return str.split("-").reduce((str, word) => {
    return str + word[0].toUpperCase() + word.slice(1);
  });
}
function splitOptionFlags(flags) {
  let shortFlag;
  let longFlag;
  const shortFlagExp = /^-[^-]$/;
  const longFlagExp = /^--[^-]/;
  const flagParts = flags.split(/[ |,]+/).concat("guard");
  if (shortFlagExp.test(flagParts[0]))
    shortFlag = flagParts.shift();
  if (longFlagExp.test(flagParts[0]))
    longFlag = flagParts.shift();
  if (!shortFlag && shortFlagExp.test(flagParts[0]))
    shortFlag = flagParts.shift();
  if (!shortFlag && longFlagExp.test(flagParts[0])) {
    shortFlag = longFlag;
    longFlag = flagParts.shift();
  }
  if (flagParts[0].startsWith("-")) {
    const unsupportedFlag = flagParts[0];
    const baseError = `option creation failed due to '${unsupportedFlag}' in option flags '${flags}'`;
    if (/^-[^-][^-]/.test(unsupportedFlag))
      throw new Error(`${baseError}
- a short flag is a single dash and a single character
  - either use a single dash and a single character (for a short flag)
  - or use a double dash for a long option (and can have two, like '--ws, --workspace')`);
    if (shortFlagExp.test(unsupportedFlag))
      throw new Error(`${baseError}
- too many short flags`);
    if (longFlagExp.test(unsupportedFlag))
      throw new Error(`${baseError}
- too many long flags`);
    throw new Error(`${baseError}
- unrecognised flag format`);
  }
  if (shortFlag === undefined && longFlag === undefined)
    throw new Error(`option creation failed due to no flags found in '${flags}'.`);
  return { shortFlag, longFlag };
}

// node_modules/commander/lib/suggestSimilar.js
var maxDistance = 3;
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > maxDistance)
    return Math.max(a.length, b.length);
  const d = [];
  for (let i = 0;i <= a.length; i++) {
    d[i] = [i];
  }
  for (let j = 0;j <= b.length; j++) {
    d[0][j] = j;
  }
  for (let j = 1;j <= b.length; j++) {
    for (let i = 1;i <= a.length; i++) {
      let cost;
      if (a[i - 1] === b[j - 1]) {
        cost = 0;
      } else {
        cost = 1;
      }
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
function suggestSimilar(word, candidates) {
  if (!candidates || candidates.length === 0)
    return "";
  candidates = Array.from(new Set(candidates));
  const searchingOptions = word.startsWith("--");
  if (searchingOptions) {
    word = word.slice(2);
    candidates = candidates.map((candidate) => candidate.slice(2));
  }
  let similar = [];
  let bestDistance = maxDistance;
  const minSimilarity = 0.4;
  candidates.forEach((candidate) => {
    if (candidate.length <= 1)
      return;
    const distance = editDistance(word, candidate);
    const length = Math.max(word.length, candidate.length);
    const similarity = (length - distance) / length;
    if (similarity > minSimilarity) {
      if (distance < bestDistance) {
        bestDistance = distance;
        similar = [candidate];
      } else if (distance === bestDistance) {
        similar.push(candidate);
      }
    }
  });
  similar.sort((a, b) => a.localeCompare(b));
  if (searchingOptions) {
    similar = similar.map((candidate) => `--${candidate}`);
  }
  if (similar.length > 1) {
    return `
(Did you mean one of ${similar.join(", ")}?)`;
  }
  if (similar.length === 1) {
    return `
(Did you mean ${similar[0]}?)`;
  }
  return "";
}

// node_modules/commander/lib/command.js
class Command extends EventEmitter {
  constructor(name) {
    super();
    this.commands = [];
    this.options = [];
    this.parent = null;
    this._allowUnknownOption = false;
    this._allowExcessArguments = false;
    this.registeredArguments = [];
    this._args = this.registeredArguments;
    this.args = [];
    this.rawArgs = [];
    this.processedArgs = [];
    this._scriptPath = null;
    this._name = name || "";
    this._optionValues = {};
    this._optionValueSources = {};
    this._storeOptionsAsProperties = false;
    this._actionHandler = null;
    this._executableHandler = false;
    this._executableFile = null;
    this._executableDir = null;
    this._defaultCommandName = null;
    this._exitCallback = null;
    this._aliases = [];
    this._combineFlagAndOptionalValue = true;
    this._description = "";
    this._summary = "";
    this._argsDescription = undefined;
    this._enablePositionalOptions = false;
    this._passThroughOptions = false;
    this._lifeCycleHooks = {};
    this._showHelpAfterError = false;
    this._showSuggestionAfterError = true;
    this._savedState = null;
    this._outputConfiguration = {
      writeOut: (str) => process2.stdout.write(str),
      writeErr: (str) => process2.stderr.write(str),
      outputError: (str, write) => write(str),
      getOutHelpWidth: () => process2.stdout.isTTY ? process2.stdout.columns : undefined,
      getErrHelpWidth: () => process2.stderr.isTTY ? process2.stderr.columns : undefined,
      getOutHasColors: () => useColor() ?? (process2.stdout.isTTY && process2.stdout.hasColors?.()),
      getErrHasColors: () => useColor() ?? (process2.stderr.isTTY && process2.stderr.hasColors?.()),
      stripColor: (str) => stripVTControlCharacters2(str)
    };
    this._hidden = false;
    this._helpOption = undefined;
    this._addImplicitHelpCommand = undefined;
    this._helpCommand = undefined;
    this._helpConfiguration = {};
    this._helpGroupHeading = undefined;
    this._defaultCommandGroup = undefined;
    this._defaultOptionGroup = undefined;
  }
  copyInheritedSettings(sourceCommand) {
    this._outputConfiguration = sourceCommand._outputConfiguration;
    this._helpOption = sourceCommand._helpOption;
    this._helpCommand = sourceCommand._helpCommand;
    this._helpConfiguration = sourceCommand._helpConfiguration;
    this._exitCallback = sourceCommand._exitCallback;
    this._storeOptionsAsProperties = sourceCommand._storeOptionsAsProperties;
    this._combineFlagAndOptionalValue = sourceCommand._combineFlagAndOptionalValue;
    this._allowExcessArguments = sourceCommand._allowExcessArguments;
    this._enablePositionalOptions = sourceCommand._enablePositionalOptions;
    this._showHelpAfterError = sourceCommand._showHelpAfterError;
    this._showSuggestionAfterError = sourceCommand._showSuggestionAfterError;
    return this;
  }
  _getCommandAndAncestors() {
    const result = [];
    for (let command = this;command; command = command.parent) {
      result.push(command);
    }
    return result;
  }
  command(nameAndArgs, actionOptsOrExecDesc, execOpts) {
    let desc = actionOptsOrExecDesc;
    let opts = execOpts;
    if (typeof desc === "object" && desc !== null) {
      opts = desc;
      desc = null;
    }
    opts = opts || {};
    const [, name, args] = nameAndArgs.match(/([^ ]+) *(.*)/);
    const cmd = this.createCommand(name);
    if (desc) {
      cmd.description(desc);
      cmd._executableHandler = true;
    }
    if (opts.isDefault)
      this._defaultCommandName = cmd._name;
    cmd._hidden = !!(opts.noHelp || opts.hidden);
    cmd._executableFile = opts.executableFile || null;
    if (args)
      cmd.arguments(args);
    this._registerCommand(cmd);
    cmd.parent = this;
    cmd.copyInheritedSettings(this);
    if (desc)
      return this;
    return cmd;
  }
  createCommand(name) {
    return new Command(name);
  }
  createHelp() {
    return Object.assign(new Help, this.configureHelp());
  }
  configureHelp(configuration) {
    if (configuration === undefined)
      return this._helpConfiguration;
    this._helpConfiguration = configuration;
    return this;
  }
  configureOutput(configuration) {
    if (configuration === undefined)
      return this._outputConfiguration;
    this._outputConfiguration = {
      ...this._outputConfiguration,
      ...configuration
    };
    return this;
  }
  showHelpAfterError(displayHelp = true) {
    if (typeof displayHelp !== "string")
      displayHelp = !!displayHelp;
    this._showHelpAfterError = displayHelp;
    return this;
  }
  showSuggestionAfterError(displaySuggestion = true) {
    this._showSuggestionAfterError = !!displaySuggestion;
    return this;
  }
  addCommand(cmd, opts) {
    if (!cmd._name) {
      throw new Error(`Command passed to .addCommand() must have a name
- specify the name in Command constructor or using .name()`);
    }
    opts = opts || {};
    if (opts.isDefault)
      this._defaultCommandName = cmd._name;
    if (opts.noHelp || opts.hidden)
      cmd._hidden = true;
    this._registerCommand(cmd);
    cmd.parent = this;
    cmd._checkForBrokenPassThrough();
    return this;
  }
  createArgument(name, description) {
    return new Argument(name, description);
  }
  argument(name, description, parseArg, defaultValue) {
    const argument = this.createArgument(name, description);
    if (typeof parseArg === "function") {
      argument.default(defaultValue).argParser(parseArg);
    } else {
      argument.default(parseArg);
    }
    this.addArgument(argument);
    return this;
  }
  arguments(names) {
    names.trim().split(/ +/).forEach((detail) => {
      this.argument(detail);
    });
    return this;
  }
  addArgument(argument) {
    const previousArgument = this.registeredArguments.slice(-1)[0];
    if (previousArgument?.variadic) {
      throw new Error(`only the last argument can be variadic '${previousArgument.name()}'`);
    }
    if (argument.required && argument.defaultValue !== undefined && argument.parseArg === undefined) {
      throw new Error(`a default value for a required argument is never used: '${argument.name()}'`);
    }
    this.registeredArguments.push(argument);
    return this;
  }
  helpCommand(enableOrNameAndArgs, description) {
    if (typeof enableOrNameAndArgs === "boolean") {
      this._addImplicitHelpCommand = enableOrNameAndArgs;
      if (enableOrNameAndArgs && this._defaultCommandGroup) {
        this._initCommandGroup(this._getHelpCommand());
      }
      return this;
    }
    const nameAndArgs = enableOrNameAndArgs ?? "help [command]";
    const [, helpName, helpArgs] = nameAndArgs.match(/([^ ]+) *(.*)/);
    const helpDescription = description ?? "display help for command";
    const helpCommand = this.createCommand(helpName);
    helpCommand.helpOption(false);
    if (helpArgs)
      helpCommand.arguments(helpArgs);
    if (helpDescription)
      helpCommand.description(helpDescription);
    this._addImplicitHelpCommand = true;
    this._helpCommand = helpCommand;
    if (enableOrNameAndArgs || description)
      this._initCommandGroup(helpCommand);
    return this;
  }
  addHelpCommand(helpCommand, deprecatedDescription) {
    if (typeof helpCommand !== "object") {
      this.helpCommand(helpCommand, deprecatedDescription);
      return this;
    }
    this._addImplicitHelpCommand = true;
    this._helpCommand = helpCommand;
    this._initCommandGroup(helpCommand);
    return this;
  }
  _getHelpCommand() {
    const hasImplicitHelpCommand = this._addImplicitHelpCommand ?? (this.commands.length && !this._actionHandler && !this._findCommand("help"));
    if (hasImplicitHelpCommand) {
      if (this._helpCommand === undefined) {
        this.helpCommand(undefined, undefined);
      }
      return this._helpCommand;
    }
    return null;
  }
  hook(event, listener) {
    const allowedValues = ["preSubcommand", "preAction", "postAction"];
    if (!allowedValues.includes(event)) {
      throw new Error(`Unexpected value for event passed to hook : '${event}'.
Expecting one of '${allowedValues.join("', '")}'`);
    }
    if (this._lifeCycleHooks[event]) {
      this._lifeCycleHooks[event].push(listener);
    } else {
      this._lifeCycleHooks[event] = [listener];
    }
    return this;
  }
  exitOverride(fn) {
    if (fn) {
      this._exitCallback = fn;
    } else {
      this._exitCallback = (err) => {
        if (err.code !== "commander.executeSubCommandAsync") {
          throw err;
        }
      };
    }
    return this;
  }
  _exit(exitCode, code, message) {
    if (this._exitCallback) {
      this._exitCallback(new CommanderError(exitCode, code, message));
    }
    process2.exit(exitCode);
  }
  action(fn) {
    const listener = (args) => {
      const expectedArgsCount = this.registeredArguments.length;
      const actionArgs = args.slice(0, expectedArgsCount);
      if (this._storeOptionsAsProperties) {
        actionArgs[expectedArgsCount] = this;
      } else {
        actionArgs[expectedArgsCount] = this.opts();
      }
      actionArgs.push(this);
      return fn.apply(this, actionArgs);
    };
    this._actionHandler = listener;
    return this;
  }
  createOption(flags, description) {
    return new Option(flags, description);
  }
  _callParseArg(target, value, previous, invalidArgumentMessage) {
    try {
      return target.parseArg(value, previous);
    } catch (err) {
      if (err.code === "commander.invalidArgument") {
        const message = `${invalidArgumentMessage} ${err.message}`;
        this.error(message, { exitCode: err.exitCode, code: err.code });
      }
      throw err;
    }
  }
  _registerOption(option) {
    const matchingOption = option.short && this._findOption(option.short) || option.long && this._findOption(option.long);
    if (matchingOption) {
      const matchingFlag = option.long && this._findOption(option.long) ? option.long : option.short;
      throw new Error(`Cannot add option '${option.flags}'${this._name && ` to command '${this._name}'`} due to conflicting flag '${matchingFlag}'
-  already used by option '${matchingOption.flags}'`);
    }
    this._initOptionGroup(option);
    this.options.push(option);
  }
  _registerCommand(command) {
    const knownBy = (cmd) => {
      return [cmd.name()].concat(cmd.aliases());
    };
    const alreadyUsed = knownBy(command).find((name) => this._findCommand(name));
    if (alreadyUsed) {
      const existingCmd = knownBy(this._findCommand(alreadyUsed)).join("|");
      const newCmd = knownBy(command).join("|");
      throw new Error(`cannot add command '${newCmd}' as already have command '${existingCmd}'`);
    }
    this._initCommandGroup(command);
    this.commands.push(command);
  }
  addOption(option) {
    this._registerOption(option);
    const oname = option.name();
    const name = option.attributeName();
    if (option.defaultValue !== undefined) {
      this.setOptionValueWithSource(name, option.defaultValue, "default");
    }
    const handleOptionValue = (val, invalidValueMessage, valueSource) => {
      if (val == null && option.presetArg !== undefined) {
        val = option.presetArg;
      }
      const oldValue = this.getOptionValue(name);
      if (val !== null && option.parseArg) {
        val = this._callParseArg(option, val, oldValue, invalidValueMessage);
      } else if (val !== null && option.variadic) {
        val = option._collectValue(val, oldValue);
      }
      if (val == null) {
        if (option.negate) {
          val = false;
        } else if (option.isBoolean() || option.optional) {
          val = true;
        } else {
          val = "";
        }
      }
      this.setOptionValueWithSource(name, val, valueSource);
    };
    this.on("option:" + oname, (val) => {
      const invalidValueMessage = `error: option '${option.flags}' argument '${val}' is invalid.`;
      handleOptionValue(val, invalidValueMessage, "cli");
    });
    if (option.envVar) {
      this.on("optionEnv:" + oname, (val) => {
        const invalidValueMessage = `error: option '${option.flags}' value '${val}' from env '${option.envVar}' is invalid.`;
        handleOptionValue(val, invalidValueMessage, "env");
      });
    }
    return this;
  }
  _optionEx(config, flags, description, fn, defaultValue) {
    if (typeof flags === "object" && flags instanceof Option) {
      throw new Error("To add an Option object use addOption() instead of option() or requiredOption()");
    }
    const option = this.createOption(flags, description);
    option.makeOptionMandatory(!!config.mandatory);
    if (typeof fn === "function") {
      option.default(defaultValue).argParser(fn);
    } else if (fn instanceof RegExp) {
      const regex = fn;
      fn = (val, def) => {
        const m = regex.exec(val);
        return m ? m[0] : def;
      };
      option.default(defaultValue).argParser(fn);
    } else {
      option.default(fn);
    }
    return this.addOption(option);
  }
  option(flags, description, parseArg, defaultValue) {
    return this._optionEx({}, flags, description, parseArg, defaultValue);
  }
  requiredOption(flags, description, parseArg, defaultValue) {
    return this._optionEx({ mandatory: true }, flags, description, parseArg, defaultValue);
  }
  combineFlagAndOptionalValue(combine = true) {
    this._combineFlagAndOptionalValue = !!combine;
    return this;
  }
  allowUnknownOption(allowUnknown = true) {
    this._allowUnknownOption = !!allowUnknown;
    return this;
  }
  allowExcessArguments(allowExcess = true) {
    this._allowExcessArguments = !!allowExcess;
    return this;
  }
  enablePositionalOptions(positional = true) {
    this._enablePositionalOptions = !!positional;
    return this;
  }
  passThroughOptions(passThrough = true) {
    this._passThroughOptions = !!passThrough;
    this._checkForBrokenPassThrough();
    return this;
  }
  _checkForBrokenPassThrough() {
    if (this.parent && this._passThroughOptions && !this.parent._enablePositionalOptions) {
      throw new Error(`passThroughOptions cannot be used for '${this._name}' without turning on enablePositionalOptions for parent command(s)`);
    }
  }
  storeOptionsAsProperties(storeAsProperties = true) {
    if (this.options.length) {
      throw new Error("call .storeOptionsAsProperties() before adding options");
    }
    if (Object.keys(this._optionValues).length) {
      throw new Error("call .storeOptionsAsProperties() before setting option values");
    }
    this._storeOptionsAsProperties = !!storeAsProperties;
    return this;
  }
  getOptionValue(key) {
    if (this._storeOptionsAsProperties) {
      return this[key];
    }
    return this._optionValues[key];
  }
  setOptionValue(key, value) {
    return this.setOptionValueWithSource(key, value, undefined);
  }
  setOptionValueWithSource(key, value, source) {
    if (this._storeOptionsAsProperties) {
      this[key] = value;
    } else {
      this._optionValues[key] = value;
    }
    this._optionValueSources[key] = source;
    return this;
  }
  getOptionValueSource(key) {
    return this._optionValueSources[key];
  }
  getOptionValueSourceWithGlobals(key) {
    let source;
    this._getCommandAndAncestors().forEach((cmd) => {
      if (Object.hasOwn(cmd._optionValueSources, key)) {
        source = cmd.getOptionValueSource(key);
      }
    });
    return source;
  }
  _prepareUserArgs(argv, parseOptions) {
    if (argv !== undefined && !Array.isArray(argv)) {
      throw new Error("first parameter to parse must be array or undefined");
    }
    parseOptions = parseOptions || {};
    if (argv === undefined && parseOptions.from === undefined) {
      if (process2.versions?.electron) {
        parseOptions.from = "electron";
      }
      const execArgv = process2.execArgv ?? [];
      if (execArgv.includes("-e") || execArgv.includes("--eval") || execArgv.includes("-p") || execArgv.includes("--print")) {
        parseOptions.from = "eval";
      }
    }
    if (argv === undefined) {
      argv = process2.argv;
    }
    this.rawArgs = argv.slice();
    let userArgs;
    switch (parseOptions.from) {
      case undefined:
      case "node":
        this._scriptPath = argv[1];
        userArgs = argv.slice(2);
        break;
      case "electron":
        if (process2.defaultApp) {
          this._scriptPath = argv[1];
          userArgs = argv.slice(2);
        } else {
          userArgs = argv.slice(1);
        }
        break;
      case "user":
        userArgs = argv.slice(0);
        break;
      case "eval":
        userArgs = argv.slice(1);
        break;
      default:
        throw new Error(`unexpected parse option { from: '${parseOptions.from}' }`);
    }
    if (!this._name && this._scriptPath)
      this.nameFromFilename(this._scriptPath);
    this._name = this._name || "program";
    return userArgs;
  }
  parse(argv, parseOptions) {
    this._prepareForParse();
    const userArgs = this._prepareUserArgs(argv, parseOptions);
    this._parseCommand([], userArgs);
    return this;
  }
  async parseAsync(argv, parseOptions) {
    this._prepareForParse();
    const userArgs = this._prepareUserArgs(argv, parseOptions);
    await this._parseCommand([], userArgs);
    return this;
  }
  _prepareForParse() {
    if (this._savedState === null) {
      this.options.filter((option) => option.negate && option.defaultValue === undefined && this.getOptionValue(option.attributeName()) === undefined).forEach((option) => {
        const positiveLongFlag = option.long.replace(/^--no-/, "--");
        if (!this._findOption(positiveLongFlag)) {
          this.setOptionValueWithSource(option.attributeName(), true, "default");
        }
      });
      this.saveStateBeforeParse();
    } else {
      this.restoreStateBeforeParse();
    }
  }
  saveStateBeforeParse() {
    this._savedState = {
      _name: this._name,
      _optionValues: { ...this._optionValues },
      _optionValueSources: { ...this._optionValueSources }
    };
  }
  restoreStateBeforeParse() {
    if (this._storeOptionsAsProperties)
      throw new Error(`Can not call parse again when storeOptionsAsProperties is true.
- either make a new Command for each call to parse, or stop storing options as properties`);
    this._name = this._savedState._name;
    this._scriptPath = null;
    this.rawArgs = [];
    this._optionValues = { ...this._savedState._optionValues };
    this._optionValueSources = { ...this._savedState._optionValueSources };
    this.args = [];
    this.processedArgs = [];
  }
  _checkForMissingExecutable(executableFile, executableDir, subcommandName) {
    if (fs.existsSync(executableFile))
      return;
    const executableDirMessage = executableDir ? `searched for local subcommand relative to directory '${executableDir}'` : "no directory for search for local subcommand, use .executableDir() to supply a custom directory";
    const executableMissing = `'${executableFile}' does not exist
 - if '${subcommandName}' is not meant to be an executable command, remove description parameter from '.command()' and use '.description()' instead
 - if the default executable name is not suitable, use the executableFile option to supply a custom name or path
 - ${executableDirMessage}`;
    throw new Error(executableMissing);
  }
  _executeSubCommand(subcommand, args) {
    args = args.slice();
    const sourceExt = [".js", ".ts", ".tsx", ".mjs", ".cjs"];
    function findFile(baseDir, baseName) {
      const localBin = path.resolve(baseDir, baseName);
      if (fs.existsSync(localBin))
        return localBin;
      if (sourceExt.includes(path.extname(baseName)))
        return;
      const foundExt = sourceExt.find((ext) => fs.existsSync(`${localBin}${ext}`));
      if (foundExt)
        return `${localBin}${foundExt}`;
      return;
    }
    this._checkForMissingMandatoryOptions();
    this._checkForConflictingOptions();
    let executableFile = subcommand._executableFile || `${this._name}-${subcommand._name}`;
    let executableDir = this._executableDir || "";
    if (this._scriptPath) {
      let resolvedScriptPath;
      try {
        resolvedScriptPath = fs.realpathSync(this._scriptPath);
      } catch {
        resolvedScriptPath = this._scriptPath;
      }
      executableDir = path.resolve(path.dirname(resolvedScriptPath), executableDir);
    }
    if (executableDir) {
      let localFile = findFile(executableDir, executableFile);
      if (!localFile && !subcommand._executableFile && this._scriptPath) {
        const legacyName = path.basename(this._scriptPath, path.extname(this._scriptPath));
        if (legacyName !== this._name) {
          localFile = findFile(executableDir, `${legacyName}-${subcommand._name}`);
        }
      }
      executableFile = localFile || executableFile;
    }
    const launchWithNode = sourceExt.includes(path.extname(executableFile));
    let proc;
    if (process2.platform !== "win32") {
      if (launchWithNode) {
        args.unshift(executableFile);
        args = incrementNodeInspectorPort(process2.execArgv).concat(args);
        proc = childProcess.spawn(process2.argv[0], args, { stdio: "inherit" });
      } else {
        proc = childProcess.spawn(executableFile, args, { stdio: "inherit" });
      }
    } else {
      this._checkForMissingExecutable(executableFile, executableDir, subcommand._name);
      args.unshift(executableFile);
      args = incrementNodeInspectorPort(process2.execArgv).concat(args);
      proc = childProcess.spawn(process2.execPath, args, { stdio: "inherit" });
    }
    if (!proc.killed) {
      const signals = ["SIGUSR1", "SIGUSR2", "SIGTERM", "SIGINT", "SIGHUP"];
      signals.forEach((signal) => {
        process2.on(signal, () => {
          if (proc.killed === false && proc.exitCode === null) {
            proc.kill(signal);
          }
        });
      });
    }
    const exitCallback = this._exitCallback;
    proc.on("close", (code) => {
      code = code ?? 1;
      if (!exitCallback) {
        process2.exit(code);
      } else {
        exitCallback(new CommanderError(code, "commander.executeSubCommandAsync", "(close)"));
      }
    });
    proc.on("error", (err) => {
      if (err.code === "ENOENT") {
        this._checkForMissingExecutable(executableFile, executableDir, subcommand._name);
      } else if (err.code === "EACCES") {
        throw new Error(`'${executableFile}' not executable`);
      }
      if (!exitCallback) {
        process2.exit(1);
      } else {
        const wrappedError = new CommanderError(1, "commander.executeSubCommandAsync", "(error)");
        wrappedError.nestedError = err;
        exitCallback(wrappedError);
      }
    });
    this.runningCommand = proc;
  }
  _dispatchSubcommand(commandName, operands, unknown) {
    const subCommand = this._findCommand(commandName);
    if (!subCommand)
      this.help({ error: true });
    subCommand._prepareForParse();
    let promiseChain;
    promiseChain = this._chainOrCallSubCommandHook(promiseChain, subCommand, "preSubcommand");
    promiseChain = this._chainOrCall(promiseChain, () => {
      if (subCommand._executableHandler) {
        this._executeSubCommand(subCommand, operands.concat(unknown));
      } else {
        return subCommand._parseCommand(operands, unknown);
      }
    });
    return promiseChain;
  }
  _dispatchHelpCommand(subcommandName) {
    if (!subcommandName) {
      this.help();
    }
    const subCommand = this._findCommand(subcommandName);
    if (subCommand && !subCommand._executableHandler) {
      subCommand.help();
    }
    return this._dispatchSubcommand(subcommandName, [], [this._getHelpOption()?.long ?? this._getHelpOption()?.short ?? "--help"]);
  }
  _checkNumberOfArguments() {
    this.registeredArguments.forEach((arg, i) => {
      if (arg.required && this.args[i] == null) {
        this.missingArgument(arg.name());
      }
    });
    if (this.registeredArguments.length > 0 && this.registeredArguments[this.registeredArguments.length - 1].variadic) {
      return;
    }
    if (this.args.length > this.registeredArguments.length) {
      this._excessArguments(this.args);
    }
  }
  _processArguments() {
    const myParseArg = (argument, value, previous) => {
      let parsedValue = value;
      if (value !== null && argument.parseArg) {
        const invalidValueMessage = `error: command-argument value '${value}' is invalid for argument '${argument.name()}'.`;
        parsedValue = this._callParseArg(argument, value, previous, invalidValueMessage);
      }
      return parsedValue;
    };
    this._checkNumberOfArguments();
    const processedArgs = [];
    this.registeredArguments.forEach((declaredArg, index) => {
      let value = declaredArg.defaultValue;
      if (declaredArg.variadic) {
        if (index < this.args.length) {
          value = this.args.slice(index);
          if (declaredArg.parseArg) {
            value = value.reduce((processed, v) => {
              return myParseArg(declaredArg, v, processed);
            }, declaredArg.defaultValue);
          }
        } else if (value === undefined) {
          value = [];
        }
      } else if (index < this.args.length) {
        value = this.args[index];
        if (declaredArg.parseArg) {
          value = myParseArg(declaredArg, value, declaredArg.defaultValue);
        }
      }
      processedArgs[index] = value;
    });
    this.processedArgs = processedArgs;
  }
  _chainOrCall(promise, fn) {
    if (promise?.then && typeof promise.then === "function") {
      return promise.then(() => fn());
    }
    return fn();
  }
  _chainOrCallHooks(promise, event) {
    let result = promise;
    const hooks = [];
    this._getCommandAndAncestors().reverse().filter((cmd) => cmd._lifeCycleHooks[event] !== undefined).forEach((hookedCommand) => {
      hookedCommand._lifeCycleHooks[event].forEach((callback) => {
        hooks.push({ hookedCommand, callback });
      });
    });
    if (event === "postAction") {
      hooks.reverse();
    }
    hooks.forEach((hookDetail) => {
      result = this._chainOrCall(result, () => {
        return hookDetail.callback(hookDetail.hookedCommand, this);
      });
    });
    return result;
  }
  _chainOrCallSubCommandHook(promise, subCommand, event) {
    let result = promise;
    if (this._lifeCycleHooks[event] !== undefined) {
      this._lifeCycleHooks[event].forEach((hook) => {
        result = this._chainOrCall(result, () => {
          return hook(this, subCommand);
        });
      });
    }
    return result;
  }
  _parseCommand(operands, unknown) {
    const parsed = this.parseOptions(unknown);
    this._parseOptionsEnv();
    this._parseOptionsImplied();
    operands = operands.concat(parsed.operands);
    unknown = parsed.unknown;
    this.args = operands.concat(unknown);
    if (operands && this._findCommand(operands[0])) {
      return this._dispatchSubcommand(operands[0], operands.slice(1), unknown);
    }
    if (this._getHelpCommand() && operands[0] === this._getHelpCommand().name()) {
      return this._dispatchHelpCommand(operands[1]);
    }
    if (this._defaultCommandName) {
      this._outputHelpIfRequested(unknown);
      return this._dispatchSubcommand(this._defaultCommandName, operands, unknown);
    }
    if (this.commands.length && this.args.length === 0 && !this._actionHandler && !this._defaultCommandName) {
      this.help({ error: true });
    }
    this._outputHelpIfRequested(parsed.unknown);
    this._checkForMissingMandatoryOptions();
    this._checkForConflictingOptions();
    const checkForUnknownOptions = () => {
      if (parsed.unknown.length > 0) {
        this.unknownOption(parsed.unknown[0]);
      }
    };
    const commandEvent = `command:${this.name()}`;
    if (this._actionHandler) {
      checkForUnknownOptions();
      this._processArguments();
      let promiseChain;
      promiseChain = this._chainOrCallHooks(promiseChain, "preAction");
      promiseChain = this._chainOrCall(promiseChain, () => this._actionHandler(this.processedArgs));
      if (this.parent) {
        promiseChain = this._chainOrCall(promiseChain, () => {
          this.parent.emit(commandEvent, operands, unknown);
        });
      }
      promiseChain = this._chainOrCallHooks(promiseChain, "postAction");
      return promiseChain;
    }
    if (this.parent?.listenerCount(commandEvent)) {
      checkForUnknownOptions();
      this._processArguments();
      this.parent.emit(commandEvent, operands, unknown);
    } else if (operands.length) {
      if (this._findCommand("*")) {
        return this._dispatchSubcommand("*", operands, unknown);
      }
      if (this.listenerCount("command:*")) {
        this.emit("command:*", operands, unknown);
      } else if (this.commands.length) {
        this.unknownCommand();
      } else {
        checkForUnknownOptions();
        this._processArguments();
      }
    } else if (this.commands.length) {
      checkForUnknownOptions();
      this.help({ error: true });
    } else {
      checkForUnknownOptions();
      this._processArguments();
    }
  }
  _findCommand(name) {
    if (!name)
      return;
    return this.commands.find((cmd) => cmd._name === name || cmd._aliases.includes(name));
  }
  _findOption(arg) {
    return this.options.find((option) => option.is(arg));
  }
  _checkForMissingMandatoryOptions() {
    this._getCommandAndAncestors().forEach((cmd) => {
      cmd.options.forEach((anOption) => {
        if (anOption.mandatory && cmd.getOptionValue(anOption.attributeName()) === undefined) {
          cmd.missingMandatoryOptionValue(anOption);
        }
      });
    });
  }
  _checkForConflictingLocalOptions() {
    const definedNonDefaultOptions = this.options.filter((option) => {
      const optionKey = option.attributeName();
      if (this.getOptionValue(optionKey) === undefined) {
        return false;
      }
      return this.getOptionValueSource(optionKey) !== "default";
    });
    const optionsWithConflicting = definedNonDefaultOptions.filter((option) => option.conflictsWith.length > 0);
    optionsWithConflicting.forEach((option) => {
      const conflictingAndDefined = definedNonDefaultOptions.find((defined) => option.conflictsWith.includes(defined.attributeName()));
      if (conflictingAndDefined) {
        this._conflictingOption(option, conflictingAndDefined);
      }
    });
  }
  _checkForConflictingOptions() {
    this._getCommandAndAncestors().forEach((cmd) => {
      cmd._checkForConflictingLocalOptions();
    });
  }
  parseOptions(args) {
    const operands = [];
    const unknown = [];
    let dest = operands;
    function maybeOption(arg) {
      return arg.length > 1 && arg[0] === "-";
    }
    const negativeNumberArg = (arg) => {
      if (!/^-(\d+|\d*\.\d+)([eE][+-]?\d+)?$/.test(arg))
        return false;
      return !this._getCommandAndAncestors().some((cmd) => cmd.options.map((opt) => opt.short).some((short) => /^-\d$/.test(short)));
    };
    let activeVariadicOption = null;
    let activeGroup = null;
    let i = 0;
    while (i < args.length || activeGroup) {
      const arg = activeGroup ?? args[i++];
      activeGroup = null;
      if (arg === "--") {
        if (dest === unknown)
          dest.push(arg);
        dest.push(...args.slice(i));
        break;
      }
      if (activeVariadicOption && (!maybeOption(arg) || negativeNumberArg(arg))) {
        this.emit(`option:${activeVariadicOption.name()}`, arg);
        continue;
      }
      activeVariadicOption = null;
      if (maybeOption(arg)) {
        const option = this._findOption(arg);
        if (option) {
          if (option.required) {
            const value = args[i++];
            if (value === undefined)
              this.optionMissingArgument(option);
            this.emit(`option:${option.name()}`, value);
          } else if (option.optional) {
            let value = null;
            if (i < args.length && (!maybeOption(args[i]) || negativeNumberArg(args[i]))) {
              value = args[i++];
            }
            this.emit(`option:${option.name()}`, value);
          } else {
            this.emit(`option:${option.name()}`);
          }
          activeVariadicOption = option.variadic ? option : null;
          continue;
        }
      }
      if (arg.length > 2 && arg[0] === "-" && arg[1] !== "-") {
        const option = this._findOption(`-${arg[1]}`);
        if (option) {
          if (option.required || option.optional && this._combineFlagAndOptionalValue) {
            this.emit(`option:${option.name()}`, arg.slice(2));
          } else {
            this.emit(`option:${option.name()}`);
            activeGroup = `-${arg.slice(2)}`;
          }
          continue;
        }
      }
      if (/^--[^=]+=/.test(arg)) {
        const index = arg.indexOf("=");
        const option = this._findOption(arg.slice(0, index));
        if (option && (option.required || option.optional)) {
          this.emit(`option:${option.name()}`, arg.slice(index + 1));
          continue;
        }
      }
      if (dest === operands && maybeOption(arg) && !(this.commands.length === 0 && negativeNumberArg(arg))) {
        dest = unknown;
      }
      if ((this._enablePositionalOptions || this._passThroughOptions) && operands.length === 0 && unknown.length === 0) {
        if (this._findCommand(arg)) {
          operands.push(arg);
          unknown.push(...args.slice(i));
          break;
        } else if (this._getHelpCommand() && arg === this._getHelpCommand().name()) {
          operands.push(arg, ...args.slice(i));
          break;
        } else if (this._defaultCommandName) {
          unknown.push(arg, ...args.slice(i));
          break;
        }
      }
      if (this._passThroughOptions) {
        dest.push(arg, ...args.slice(i));
        break;
      }
      dest.push(arg);
    }
    return { operands, unknown };
  }
  opts() {
    if (this._storeOptionsAsProperties) {
      const result = {};
      const len = this.options.length;
      for (let i = 0;i < len; i++) {
        const key = this.options[i].attributeName();
        result[key] = key === this._versionOptionName ? this._version : this[key];
      }
      return result;
    }
    return this._optionValues;
  }
  optsWithGlobals() {
    return this._getCommandAndAncestors().reduce((combinedOptions, cmd) => Object.assign(combinedOptions, cmd.opts()), {});
  }
  error(message, errorOptions) {
    this._outputConfiguration.outputError(`${message}
`, this._outputConfiguration.writeErr);
    if (typeof this._showHelpAfterError === "string") {
      this._outputConfiguration.writeErr(`${this._showHelpAfterError}
`);
    } else if (this._showHelpAfterError) {
      this._outputConfiguration.writeErr(`
`);
      this.outputHelp({ error: true });
    }
    const config = errorOptions || {};
    const exitCode = config.exitCode || 1;
    const code = config.code || "commander.error";
    this._exit(exitCode, code, message);
  }
  _parseOptionsEnv() {
    this.options.forEach((option) => {
      if (option.envVar && option.envVar in process2.env) {
        const optionKey = option.attributeName();
        if (this.getOptionValue(optionKey) === undefined || ["default", "config", "env"].includes(this.getOptionValueSource(optionKey))) {
          if (option.required || option.optional) {
            this.emit(`optionEnv:${option.name()}`, process2.env[option.envVar]);
          } else {
            this.emit(`optionEnv:${option.name()}`);
          }
        }
      }
    });
  }
  _parseOptionsImplied() {
    const dualHelper = new DualOptions(this.options);
    const hasCustomOptionValue = (optionKey) => {
      return this.getOptionValue(optionKey) !== undefined && !["default", "implied"].includes(this.getOptionValueSource(optionKey));
    };
    this.options.filter((option) => option.implied !== undefined && hasCustomOptionValue(option.attributeName()) && dualHelper.valueFromOption(this.getOptionValue(option.attributeName()), option)).forEach((option) => {
      Object.keys(option.implied).filter((impliedKey) => !hasCustomOptionValue(impliedKey)).forEach((impliedKey) => {
        this.setOptionValueWithSource(impliedKey, option.implied[impliedKey], "implied");
      });
    });
  }
  missingArgument(name) {
    const message = `error: missing required argument '${name}'`;
    this.error(message, { code: "commander.missingArgument" });
  }
  optionMissingArgument(option) {
    const message = `error: option '${option.flags}' argument missing`;
    this.error(message, { code: "commander.optionMissingArgument" });
  }
  missingMandatoryOptionValue(option) {
    const message = `error: required option '${option.flags}' not specified`;
    this.error(message, { code: "commander.missingMandatoryOptionValue" });
  }
  _conflictingOption(option, conflictingOption) {
    const findBestOptionFromValue = (option) => {
      const optionKey = option.attributeName();
      const optionValue = this.getOptionValue(optionKey);
      const negativeOption = this.options.find((target) => target.negate && optionKey === target.attributeName());
      const positiveOption = this.options.find((target) => !target.negate && optionKey === target.attributeName());
      if (negativeOption && (negativeOption.presetArg === undefined && optionValue === false || negativeOption.presetArg !== undefined && optionValue === negativeOption.presetArg)) {
        return negativeOption;
      }
      return positiveOption || option;
    };
    const getErrorMessage = (option) => {
      const bestOption = findBestOptionFromValue(option);
      const optionKey = bestOption.attributeName();
      const source = this.getOptionValueSource(optionKey);
      if (source === "env") {
        return `environment variable '${bestOption.envVar}'`;
      }
      return `option '${bestOption.flags}'`;
    };
    const message = `error: ${getErrorMessage(option)} cannot be used with ${getErrorMessage(conflictingOption)}`;
    this.error(message, { code: "commander.conflictingOption" });
  }
  unknownOption(flag) {
    if (this._allowUnknownOption)
      return;
    let suggestion = "";
    if (flag.startsWith("--") && this._showSuggestionAfterError) {
      let candidateFlags = [];
      let command = this;
      do {
        const moreFlags = command.createHelp().visibleOptions(command).filter((option) => option.long).map((option) => option.long);
        candidateFlags = candidateFlags.concat(moreFlags);
        command = command.parent;
      } while (command && !command._enablePositionalOptions);
      suggestion = suggestSimilar(flag, candidateFlags);
    }
    const message = `error: unknown option '${flag}'${suggestion}`;
    this.error(message, { code: "commander.unknownOption" });
  }
  _excessArguments(receivedArgs) {
    if (this._allowExcessArguments)
      return;
    const expected = this.registeredArguments.length;
    const s = expected === 1 ? "" : "s";
    const received = receivedArgs.length;
    const forSubcommand = this.parent ? ` for '${this.name()}'` : "";
    const details = receivedArgs.join(", ");
    const message = `error: too many arguments${forSubcommand}. Expected ${expected} argument${s} but got ${received}: ${details}.`;
    this.error(message, { code: "commander.excessArguments" });
  }
  unknownCommand() {
    const unknownName = this.args[0];
    let suggestion = "";
    if (this._showSuggestionAfterError) {
      const candidateNames = [];
      this.createHelp().visibleCommands(this).forEach((command) => {
        candidateNames.push(command.name());
        if (command.alias())
          candidateNames.push(command.alias());
      });
      suggestion = suggestSimilar(unknownName, candidateNames);
    }
    const message = `error: unknown command '${unknownName}'${suggestion}`;
    this.error(message, { code: "commander.unknownCommand" });
  }
  version(str, flags, description) {
    if (str === undefined)
      return this._version;
    this._version = str;
    flags = flags || "-V, --version";
    description = description || "output the version number";
    const versionOption = this.createOption(flags, description);
    this._versionOptionName = versionOption.attributeName();
    this._registerOption(versionOption);
    this.on("option:" + versionOption.name(), () => {
      this._outputConfiguration.writeOut(`${str}
`);
      this._exit(0, "commander.version", str);
    });
    return this;
  }
  description(str, argsDescription) {
    if (str === undefined && argsDescription === undefined)
      return this._description;
    this._description = str;
    if (argsDescription) {
      this._argsDescription = argsDescription;
    }
    return this;
  }
  summary(str) {
    if (str === undefined)
      return this._summary;
    this._summary = str;
    return this;
  }
  alias(alias) {
    if (alias === undefined)
      return this._aliases[0];
    let command = this;
    if (this.commands.length !== 0 && this.commands[this.commands.length - 1]._executableHandler) {
      command = this.commands[this.commands.length - 1];
    }
    if (alias === command._name)
      throw new Error("Command alias can't be the same as its name");
    const matchingCommand = this.parent?._findCommand(alias);
    if (matchingCommand) {
      const existingCmd = [matchingCommand.name()].concat(matchingCommand.aliases()).join("|");
      throw new Error(`cannot add alias '${alias}' to command '${this.name()}' as already have command '${existingCmd}'`);
    }
    command._aliases.push(alias);
    return this;
  }
  aliases(aliases) {
    if (aliases === undefined)
      return this._aliases;
    aliases.forEach((alias) => this.alias(alias));
    return this;
  }
  usage(str) {
    if (str === undefined) {
      if (this._usage)
        return this._usage;
      const args = this.registeredArguments.map((arg) => {
        return humanReadableArgName(arg);
      });
      return [].concat(this.options.length || this._helpOption !== null ? "[options]" : [], this.commands.length ? "[command]" : [], this.registeredArguments.length ? args : []).join(" ");
    }
    this._usage = str;
    return this;
  }
  name(str) {
    if (str === undefined)
      return this._name;
    this._name = str;
    return this;
  }
  helpGroup(heading) {
    if (heading === undefined)
      return this._helpGroupHeading ?? "";
    this._helpGroupHeading = heading;
    return this;
  }
  commandsGroup(heading) {
    if (heading === undefined)
      return this._defaultCommandGroup ?? "";
    this._defaultCommandGroup = heading;
    return this;
  }
  optionsGroup(heading) {
    if (heading === undefined)
      return this._defaultOptionGroup ?? "";
    this._defaultOptionGroup = heading;
    return this;
  }
  _initOptionGroup(option) {
    if (this._defaultOptionGroup && !option.helpGroupHeading)
      option.helpGroup(this._defaultOptionGroup);
  }
  _initCommandGroup(cmd) {
    if (this._defaultCommandGroup && !cmd.helpGroup())
      cmd.helpGroup(this._defaultCommandGroup);
  }
  nameFromFilename(filename) {
    this._name = path.basename(filename, path.extname(filename));
    return this;
  }
  executableDir(path2) {
    if (path2 === undefined)
      return this._executableDir;
    this._executableDir = path2;
    return this;
  }
  helpInformation(contextOptions) {
    const helper = this.createHelp();
    const context = this._getOutputContext(contextOptions);
    helper.prepareContext({
      error: context.error,
      helpWidth: context.helpWidth,
      outputHasColors: context.hasColors
    });
    const text = helper.formatHelp(this, helper);
    if (context.hasColors)
      return text;
    return this._outputConfiguration.stripColor(text);
  }
  _getOutputContext(contextOptions) {
    contextOptions = contextOptions || {};
    const error = !!contextOptions.error;
    let baseWrite;
    let hasColors;
    let helpWidth;
    if (error) {
      baseWrite = (str) => this._outputConfiguration.writeErr(str);
      hasColors = this._outputConfiguration.getErrHasColors();
      helpWidth = this._outputConfiguration.getErrHelpWidth();
    } else {
      baseWrite = (str) => this._outputConfiguration.writeOut(str);
      hasColors = this._outputConfiguration.getOutHasColors();
      helpWidth = this._outputConfiguration.getOutHelpWidth();
    }
    const write = (str) => {
      if (!hasColors)
        str = this._outputConfiguration.stripColor(str);
      return baseWrite(str);
    };
    return { error, write, hasColors, helpWidth };
  }
  outputHelp(contextOptions) {
    let deprecatedCallback;
    if (typeof contextOptions === "function") {
      deprecatedCallback = contextOptions;
      contextOptions = undefined;
    }
    const outputContext = this._getOutputContext(contextOptions);
    const eventContext = {
      error: outputContext.error,
      write: outputContext.write,
      command: this
    };
    this._getCommandAndAncestors().reverse().forEach((command) => command.emit("beforeAllHelp", eventContext));
    this.emit("beforeHelp", eventContext);
    let helpInformation = this.helpInformation({ error: outputContext.error });
    if (deprecatedCallback) {
      helpInformation = deprecatedCallback(helpInformation);
      if (typeof helpInformation !== "string" && !Buffer.isBuffer(helpInformation)) {
        throw new Error("outputHelp callback must return a string or a Buffer");
      }
    }
    outputContext.write(helpInformation);
    if (this._getHelpOption()?.long) {
      this.emit(this._getHelpOption().long);
    }
    this.emit("afterHelp", eventContext);
    this._getCommandAndAncestors().forEach((command) => command.emit("afterAllHelp", eventContext));
  }
  helpOption(flags, description) {
    if (typeof flags === "boolean") {
      if (flags) {
        if (this._helpOption === null)
          this._helpOption = undefined;
        if (this._defaultOptionGroup) {
          this._initOptionGroup(this._getHelpOption());
        }
      } else {
        this._helpOption = null;
      }
      return this;
    }
    this._helpOption = this.createOption(flags ?? "-h, --help", description ?? "display help for command");
    if (flags || description)
      this._initOptionGroup(this._helpOption);
    return this;
  }
  _getHelpOption() {
    if (this._helpOption === undefined) {
      this.helpOption(undefined, undefined);
    }
    return this._helpOption;
  }
  addHelpOption(option) {
    this._helpOption = option;
    this._initOptionGroup(option);
    return this;
  }
  help(contextOptions) {
    this.outputHelp(contextOptions);
    let exitCode = Number(process2.exitCode ?? 0);
    if (exitCode === 0 && contextOptions && typeof contextOptions !== "function" && contextOptions.error) {
      exitCode = 1;
    }
    this._exit(exitCode, "commander.help", "(outputHelp)");
  }
  addHelpText(position, text) {
    const allowedValues = ["beforeAll", "before", "after", "afterAll"];
    if (!allowedValues.includes(position)) {
      throw new Error(`Unexpected value for position to addHelpText.
Expecting one of '${allowedValues.join("', '")}'`);
    }
    const helpEvent = `${position}Help`;
    this.on(helpEvent, (context) => {
      let helpStr;
      if (typeof text === "function") {
        helpStr = text({ error: context.error, command: context.command });
      } else {
        helpStr = text;
      }
      if (helpStr) {
        context.write(`${helpStr}
`);
      }
    });
    return this;
  }
  _outputHelpIfRequested(args) {
    const helpOption = this._getHelpOption();
    const helpRequested = helpOption && args.find((arg) => helpOption.is(arg));
    if (helpRequested) {
      this.outputHelp();
      this._exit(0, "commander.helpDisplayed", "(outputHelp)");
    }
  }
}
function incrementNodeInspectorPort(args) {
  return args.map((arg) => {
    if (!arg.startsWith("--inspect")) {
      return arg;
    }
    let debugOption;
    let debugHost = "127.0.0.1";
    let debugPort = "9229";
    let match;
    if ((match = arg.match(/^(--inspect(-brk|-wait)?)$/)) !== null) {
      debugOption = match[1];
    } else if ((match = arg.match(/^(--inspect(-brk|-port|-wait)?)=(\[[^\]]+\]|[^:]+)$/)) !== null) {
      debugOption = match[1];
      if (/^\d+$/.test(match[3])) {
        debugPort = match[3];
      } else {
        debugHost = match[3];
      }
    } else if ((match = arg.match(/^(--inspect(-brk|-port|-wait)?)=(\[[^\]]+\]|[^:]+):(\d+)$/)) !== null) {
      debugOption = match[1];
      debugHost = match[3];
      debugPort = match[4];
    }
    if (debugOption && debugPort !== "0") {
      return `${debugOption}=${debugHost}:${parseInt(debugPort) + 1}`;
    }
    return arg;
  });
}
function useColor() {
  if (process2.env.NO_COLOR || process2.env.FORCE_COLOR === "0" || process2.env.FORCE_COLOR === "false")
    return false;
  if (process2.env.FORCE_COLOR || process2.env.CLICOLOR_FORCE !== undefined)
    return true;
  return;
}

// node_modules/commander/index.js
var program = new Command;
// package.json
var package_default = {
  name: "@alexgorbatchev/shadcn",
  version: "0.0.267",
  description: "Sharp, monospace React components with compact, comfortable, and touch densities.",
  homepage: "https://alexgorbatchev.github.io/shadcn/",
  license: "MIT",
  repository: {
    type: "git",
    url: "git+https://github.com/alexgorbatchev/shadcn.git"
  },
  bin: {
    "shadcn-prototype": "dist/prototype.js"
  },
  files: [
    "dist",
    "llms",
    "llms.txt",
    "LICENSE",
    "THIRD_PARTY_NOTICES.md",
    "assistant-ui-catalog.json",
    "licenses",
    "templates/prototype"
  ],
  type: "module",
  sideEffects: [
    "**/*.css"
  ],
  exports: {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js"
    },
    "./theme.css": "./dist/theme.css",
    "./typeset.css": "./dist/typeset.css",
    "./fonts.css": "./dist/fonts.css",
    "./sources/*.css": "./dist/sources/*.css",
    "./oxlint": {
      types: "./dist/oxlint.d.ts",
      import: "./dist/oxlint.js"
    },
    "./testing": {
      types: "./dist/testing/index.d.ts",
      import: "./dist/testing/index.js"
    },
    "./chart": {
      types: "./dist/components/chart/index.d.ts",
      import: "./dist/components/chart/index.js"
    },
    "./calendar": {
      types: "./dist/components/calendar/index.d.ts",
      import: "./dist/components/calendar/index.js"
    },
    "./persian-calendar": {
      types: "./dist/components/persian-calendar/index.d.ts",
      import: "./dist/components/persian-calendar/index.js"
    },
    "./carousel": {
      types: "./dist/components/carousel/index.d.ts",
      import: "./dist/components/carousel/index.js"
    },
    "./command": {
      types: "./dist/components/command/index.d.ts",
      import: "./dist/components/command/index.js"
    },
    "./command-core": {
      types: "./dist/components/command-core/index.d.ts",
      import: "./dist/components/command-core/index.js"
    },
    "./command-palette": {
      types: "./dist/components/command-palette/index.d.ts",
      import: "./dist/components/command-palette/index.js"
    },
    "./shortcuts": {
      types: "./dist/components/shortcuts/index.d.ts",
      import: "./dist/components/shortcuts/index.js"
    },
    "./resizable": {
      types: "./dist/components/resizable/index.d.ts",
      import: "./dist/components/resizable/index.js"
    },
    "./text-diff": {
      types: "./dist/components/text-diff/index.d.ts",
      import: "./dist/components/text-diff/index.js"
    },
    "./sonner": {
      types: "./dist/components/sonner/index.d.ts",
      import: "./dist/components/sonner/index.js"
    },
    "./input-otp": {
      types: "./dist/components/input-otp/index.d.ts",
      import: "./dist/components/input-otp/index.js"
    },
    "./message-scroller": {
      types: "./dist/components/message-scroller/index.d.ts",
      import: "./dist/components/message-scroller/index.js"
    },
    "./questionnaire": {
      types: "./dist/components/questionnaire/index.d.ts",
      import: "./dist/components/questionnaire/index.js"
    },
    "./reconnecting-stream": {
      types: "./dist/components/reconnecting-stream/index.d.ts",
      import: "./dist/components/reconnecting-stream/index.js"
    },
    "./assistant-ui": {
      types: "./dist/components/assistant-ui/index.d.ts",
      import: "./dist/components/assistant-ui/index.js"
    },
    "./assistant-ui/native": {
      types: "./dist/components/assistant-ui/native/index.d.ts",
      import: "./dist/components/assistant-ui/native/index.js"
    },
    "./assistant-ui.css": "./dist/assistant-ui.css",
    "./assistant-ui/inline-citation": {
      types: "./dist/components/assistant-ui/elements/InlineCitation.d.ts",
      import: "./dist/components/assistant-ui/elements/InlineCitation.js"
    },
    "./assistant-ui/composer-voice": {
      types: "./dist/components/assistant-ui/elements/ComposerVoice.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerVoice.js"
    },
    "./assistant-ui/approval-card": {
      types: "./dist/components/assistant-ui/elements/ApprovalCard.d.ts",
      import: "./dist/components/assistant-ui/elements/ApprovalCard.js"
    },
    "./assistant-ui/voice-conversation": {
      types: "./dist/components/assistant-ui/elements/VoiceConversation.d.ts",
      import: "./dist/components/assistant-ui/elements/VoiceConversation.js"
    },
    "./assistant-ui/run-activity": {
      types: "./dist/components/assistant-ui/elements/RunActivity.d.ts",
      import: "./dist/components/assistant-ui/elements/RunActivity.js"
    },
    "./assistant-ui/eve-ask-question": {
      types: "./dist/components/assistant-ui/elements/EveAskQuestion.d.ts",
      import: "./dist/components/assistant-ui/elements/EveAskQuestion.js"
    },
    "./assistant-ui/file-tree": {
      types: "./dist/components/assistant-ui/elements/FileTree.d.ts",
      import: "./dist/components/assistant-ui/elements/FileTree.js"
    },
    "./assistant-ui/confidence-marker": {
      types: "./dist/components/assistant-ui/elements/ConfidenceMarker.d.ts",
      import: "./dist/components/assistant-ui/elements/ConfidenceMarker.js"
    },
    "./assistant-ui/artifact-card": {
      types: "./dist/components/assistant-ui/elements/ArtifactCard.d.ts",
      import: "./dist/components/assistant-ui/elements/ArtifactCard.js"
    },
    "./assistant-ui/frac": {
      types: "./dist/components/assistant-ui/elements/Frac.d.ts",
      import: "./dist/components/assistant-ui/elements/Frac.js"
    },
    "./assistant-ui/permission-grant": {
      types: "./dist/components/assistant-ui/elements/PermissionGrant.d.ts",
      import: "./dist/components/assistant-ui/elements/PermissionGrant.js"
    },
    "./assistant-ui/option-text": {
      types: "./dist/components/assistant-ui/elements/OptionText.d.ts",
      import: "./dist/components/assistant-ui/elements/OptionText.js"
    },
    "./assistant-ui/model-selector-item": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorItem.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorItem.js"
    },
    "./assistant-ui/math-block": {
      types: "./dist/components/assistant-ui/elements/MathBlock.d.ts",
      import: "./dist/components/assistant-ui/elements/MathBlock.js"
    },
    "./assistant-ui/schedule-card": {
      types: "./dist/components/assistant-ui/elements/ScheduleCard.d.ts",
      import: "./dist/components/assistant-ui/elements/ScheduleCard.js"
    },
    "./assistant-ui/model-selector-value": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorValue.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorValue.js"
    },
    "./assistant-ui/subagent-list": {
      types: "./dist/components/assistant-ui/elements/SubagentList.d.ts",
      import: "./dist/components/assistant-ui/elements/SubagentList.js"
    },
    "./assistant-ui/mcp-server-panel": {
      types: "./dist/components/assistant-ui/elements/McpServerPanel.d.ts",
      import: "./dist/components/assistant-ui/elements/McpServerPanel.js"
    },
    "./assistant-ui/reviewable-diff": {
      types: "./dist/components/assistant-ui/elements/ReviewableDiff.d.ts",
      import: "./dist/components/assistant-ui/elements/ReviewableDiff.js"
    },
    "./assistant-ui/retrieval-chunks": {
      types: "./dist/components/assistant-ui/elements/RetrievalChunks.d.ts",
      import: "./dist/components/assistant-ui/elements/RetrievalChunks.js"
    },
    "./assistant-ui/image-generation": {
      types: "./dist/components/assistant-ui/elements/ImageGeneration.d.ts",
      import: "./dist/components/assistant-ui/elements/ImageGeneration.js"
    },
    "./assistant-ui/claude-logo": {
      types: "./dist/components/assistant-ui/elements/ClaudeLogo.d.ts",
      import: "./dist/components/assistant-ui/elements/ClaudeLogo.js"
    },
    "./assistant-ui/context-display": {
      types: "./dist/components/assistant-ui/elements/ContextDisplay.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplay.js"
    },
    "./assistant-ui/composer-model-trigger": {
      types: "./dist/components/assistant-ui/elements/ComposerModelTrigger.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerModelTrigger.js"
    },
    "./assistant-ui/video-player": {
      types: "./dist/components/assistant-ui/elements/VideoPlayer.d.ts",
      import: "./dist/components/assistant-ui/elements/VideoPlayer.js"
    },
    "./assistant-ui/agent-status": {
      types: "./dist/components/assistant-ui/elements/AgentStatus.d.ts",
      import: "./dist/components/assistant-ui/elements/AgentStatus.js"
    },
    "./assistant-ui/model-selector-search": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorSearch.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorSearch.js"
    },
    "./assistant-ui/typing-indicator": {
      types: "./dist/components/assistant-ui/elements/TypingIndicator.d.ts",
      import: "./dist/components/assistant-ui/elements/TypingIndicator.js"
    },
    "./assistant-ui/question-flow": {
      types: "./dist/components/assistant-ui/elements/QuestionFlow.d.ts",
      import: "./dist/components/assistant-ui/elements/QuestionFlow.js"
    },
    "./assistant-ui/composer-command-item": {
      types: "./dist/components/assistant-ui/elements/ComposerCommandItem.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerCommandItem.js"
    },
    "./assistant-ui/composer-person-item": {
      types: "./dist/components/assistant-ui/elements/ComposerPersonItem.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerPersonItem.js"
    },
    "./assistant-ui/composer-attachment-chip": {
      types: "./dist/components/assistant-ui/elements/ComposerAttachmentChip.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerAttachmentChip.js"
    },
    "./assistant-ui/composer-toolbar": {
      types: "./dist/components/assistant-ui/elements/ComposerToolbar.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerToolbar.js"
    },
    "./assistant-ui/context-breakdown": {
      types: "./dist/components/assistant-ui/elements/ContextBreakdown.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextBreakdown.js"
    },
    "./assistant-ui/composer-actions": {
      types: "./dist/components/assistant-ui/elements/ComposerActions.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerActions.js"
    },
    "./assistant-ui/agent-plan": {
      types: "./dist/components/assistant-ui/elements/AgentPlan.d.ts",
      import: "./dist/components/assistant-ui/elements/AgentPlan.js"
    },
    "./assistant-ui/prompt-library": {
      types: "./dist/components/assistant-ui/elements/PromptLibrary.d.ts",
      import: "./dist/components/assistant-ui/elements/PromptLibrary.js"
    },
    "./assistant-ui/thread-search": {
      types: "./dist/components/assistant-ui/elements/ThreadSearch.d.ts",
      import: "./dist/components/assistant-ui/elements/ThreadSearch.js"
    },
    "./assistant-ui/composer": {
      types: "./dist/components/assistant-ui/elements/Composer.d.ts",
      import: "./dist/components/assistant-ui/elements/Composer.js"
    },
    "./assistant-ui/model-selector-content": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorContent.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorContent.js"
    },
    "./assistant-ui/composer-attach-button": {
      types: "./dist/components/assistant-ui/elements/ComposerAttachButton.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerAttachButton.js"
    },
    "./assistant-ui/syntax-highlighter": {
      types: "./dist/components/assistant-ui/elements/SyntaxHighlighter.d.ts",
      import: "./dist/components/assistant-ui/elements/SyntaxHighlighter.js"
    },
    "./assistant-ui/todo-list": {
      types: "./dist/components/assistant-ui/elements/TodoList.d.ts",
      import: "./dist/components/assistant-ui/elements/TodoList.js"
    },
    "./assistant-ui/memory-chips": {
      types: "./dist/components/assistant-ui/elements/MemoryChips.d.ts",
      import: "./dist/components/assistant-ui/elements/MemoryChips.js"
    },
    "./assistant-ui/composer-context": {
      types: "./dist/components/assistant-ui/elements/ComposerContext.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerContext.js"
    },
    "./assistant-ui/message-branches": {
      types: "./dist/components/assistant-ui/elements/MessageBranches.d.ts",
      import: "./dist/components/assistant-ui/elements/MessageBranches.js"
    },
    "./assistant-ui/model-selector-separator": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorSeparator.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorSeparator.js"
    },
    "./assistant-ui/sources": {
      types: "./dist/components/assistant-ui/elements/Sources.d.ts",
      import: "./dist/components/assistant-ui/elements/Sources.js"
    },
    "./assistant-ui/error-state": {
      types: "./dist/components/assistant-ui/elements/ErrorState.d.ts",
      import: "./dist/components/assistant-ui/elements/ErrorState.js"
    },
    "./assistant-ui/audio-player": {
      types: "./dist/components/assistant-ui/elements/AudioPlayer.d.ts",
      import: "./dist/components/assistant-ui/elements/AudioPlayer.js"
    },
    "./assistant-ui/background-inbox": {
      types: "./dist/components/assistant-ui/elements/BackgroundInbox.d.ts",
      import: "./dist/components/assistant-ui/elements/BackgroundInbox.js"
    },
    "./assistant-ui/tool-call": {
      types: "./dist/components/assistant-ui/elements/ToolCall.d.ts",
      import: "./dist/components/assistant-ui/elements/ToolCall.js"
    },
    "./assistant-ui/document-reference": {
      types: "./dist/components/assistant-ui/elements/DocumentReference.d.ts",
      import: "./dist/components/assistant-ui/elements/DocumentReference.js"
    },
    "./assistant-ui/command-palette": {
      types: "./dist/components/assistant-ui/elements/CommandPalette.d.ts",
      import: "./dist/components/assistant-ui/elements/CommandPalette.js"
    },
    "./assistant-ui/open-ai-logo": {
      types: "./dist/components/assistant-ui/elements/OpenAILogo.d.ts",
      import: "./dist/components/assistant-ui/elements/OpenAILogo.js"
    },
    "./assistant-ui/web-search": {
      types: "./dist/components/assistant-ui/elements/WebSearch.d.ts",
      import: "./dist/components/assistant-ui/elements/WebSearch.js"
    },
    "./assistant-ui/message-timing": {
      types: "./dist/components/assistant-ui/elements/MessageTiming.d.ts",
      import: "./dist/components/assistant-ui/elements/MessageTiming.js"
    },
    "./assistant-ui/reasoning-root": {
      types: "./dist/components/assistant-ui/elements/ReasoningRoot.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningRoot.js"
    },
    "./assistant-ui/cost-meter": {
      types: "./dist/components/assistant-ui/elements/CostMeter.d.ts",
      import: "./dist/components/assistant-ui/elements/CostMeter.js"
    },
    "./assistant-ui/model-selector-group": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorGroup.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorGroup.js"
    },
    "./assistant-ui/chart": {
      types: "./dist/components/assistant-ui/elements/Chart.d.ts",
      import: "./dist/components/assistant-ui/elements/Chart.js"
    },
    "./assistant-ui/context-display-content": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayContent.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayContent.js"
    },
    "./assistant-ui/tool-error": {
      types: "./dist/components/assistant-ui/elements/ToolError.d.ts",
      import: "./dist/components/assistant-ui/elements/ToolError.js"
    },
    "./assistant-ui/message-queue": {
      types: "./dist/components/assistant-ui/elements/MessageQueue.d.ts",
      import: "./dist/components/assistant-ui/elements/MessageQueue.js"
    },
    "./assistant-ui/model-selector-focus-anchor": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorFocusAnchor.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorFocusAnchor.js"
    },
    "./assistant-ui/reasoning-effort": {
      types: "./dist/components/assistant-ui/elements/ReasoningEffort.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningEffort.js"
    },
    "./assistant-ui/dot-matrix": {
      types: "./dist/components/assistant-ui/elements/DotMatrix.d.ts",
      import: "./dist/components/assistant-ui/elements/DotMatrix.js"
    },
    "./assistant-ui/generation-loader": {
      types: "./dist/components/assistant-ui/elements/GenerationLoader.d.ts",
      import: "./dist/components/assistant-ui/elements/GenerationLoader.js"
    },
    "./assistant-ui/model-selector-effort": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorEffort.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorEffort.js"
    },
    "./assistant-ui/generative-ui": {
      types: "./dist/components/assistant-ui/elements/GenerativeUi.d.ts",
      import: "./dist/components/assistant-ui/elements/GenerativeUi.js"
    },
    "./assistant-ui/model-selector-empty": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorEmpty.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorEmpty.js"
    },
    "./assistant-ui/number-roll": {
      types: "./dist/components/assistant-ui/elements/NumberRoll.d.ts",
      import: "./dist/components/assistant-ui/elements/NumberRoll.js"
    },
    "./assistant-ui/elicitation-form": {
      types: "./dist/components/assistant-ui/elements/ElicitationForm.d.ts",
      import: "./dist/components/assistant-ui/elements/ElicitationForm.js"
    },
    "./assistant-ui/thinking-indicator": {
      types: "./dist/components/assistant-ui/elements/ThinkingIndicator.d.ts",
      import: "./dist/components/assistant-ui/elements/ThinkingIndicator.js"
    },
    "./assistant-ui/scroll-anchor": {
      types: "./dist/components/assistant-ui/elements/ScrollAnchor.d.ts",
      import: "./dist/components/assistant-ui/elements/ScrollAnchor.js"
    },
    "./assistant-ui/directive-text": {
      types: "./dist/components/assistant-ui/elements/DirectiveText.d.ts",
      import: "./dist/components/assistant-ui/elements/DirectiveText.js"
    },
    "./assistant-ui/activity-graph": {
      types: "./dist/components/assistant-ui/elements/ActivityGraph.d.ts",
      import: "./dist/components/assistant-ui/elements/ActivityGraph.js"
    },
    "./assistant-ui/code-diff": {
      types: "./dist/components/assistant-ui/elements/CodeDiff.d.ts",
      import: "./dist/components/assistant-ui/elements/CodeDiff.js"
    },
    "./assistant-ui/conversation-search": {
      types: "./dist/components/assistant-ui/elements/ConversationSearch.d.ts",
      import: "./dist/components/assistant-ui/elements/ConversationSearch.js"
    },
    "./assistant-ui/context-display-text": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayText.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayText.js"
    },
    "./assistant-ui/context-display-ring": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayRing.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayRing.js"
    },
    "./assistant-ui/thread-list": {
      types: "./dist/components/assistant-ui/elements/ThreadList.d.ts",
      import: "./dist/components/assistant-ui/elements/ThreadList.js"
    },
    "./assistant-ui/map-answer": {
      types: "./dist/components/assistant-ui/elements/MapAnswer.d.ts",
      import: "./dist/components/assistant-ui/elements/MapAnswer.js"
    },
    "./assistant-ui/code-runner": {
      types: "./dist/components/assistant-ui/elements/CodeRunner.d.ts",
      import: "./dist/components/assistant-ui/elements/CodeRunner.js"
    },
    "./assistant-ui/file": {
      types: "./dist/components/assistant-ui/elements/File.d.ts",
      import: "./dist/components/assistant-ui/elements/File.js"
    },
    "./assistant-ui/model-selector": {
      types: "./dist/components/assistant-ui/elements/ModelSelector.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelector.js"
    },
    "./assistant-ui/message-attachments": {
      types: "./dist/components/assistant-ui/elements/MessageAttachments.d.ts",
      import: "./dist/components/assistant-ui/elements/MessageAttachments.js"
    },
    "./assistant-ui/citation": {
      types: "./dist/components/assistant-ui/elements/Citation.d.ts",
      import: "./dist/components/assistant-ui/elements/Citation.js"
    },
    "./assistant-ui/message-actions": {
      types: "./dist/components/assistant-ui/elements/MessageActions.d.ts",
      import: "./dist/components/assistant-ui/elements/MessageActions.js"
    },
    "./assistant-ui/quote-reply": {
      types: "./dist/components/assistant-ui/elements/QuoteReply.d.ts",
      import: "./dist/components/assistant-ui/elements/QuoteReply.js"
    },
    "./assistant-ui/read-aloud": {
      types: "./dist/components/assistant-ui/elements/ReadAloud.d.ts",
      import: "./dist/components/assistant-ui/elements/ReadAloud.js"
    },
    "./assistant-ui/computer-use": {
      types: "./dist/components/assistant-ui/elements/ComputerUse.d.ts",
      import: "./dist/components/assistant-ui/elements/ComputerUse.js"
    },
    "./assistant-ui/day-separator": {
      types: "./dist/components/assistant-ui/elements/DaySeparator.d.ts",
      import: "./dist/components/assistant-ui/elements/DaySeparator.js"
    },
    "./assistant-ui/reasoning-text": {
      types: "./dist/components/assistant-ui/elements/ReasoningText.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningText.js"
    },
    "./assistant-ui/heat-graph": {
      types: "./dist/components/assistant-ui/elements/HeatGraph.d.ts",
      import: "./dist/components/assistant-ui/elements/HeatGraph.js"
    },
    "./assistant-ui/mobile-composer": {
      types: "./dist/components/assistant-ui/elements/MobileComposer.d.ts",
      import: "./dist/components/assistant-ui/elements/MobileComposer.js"
    },
    "./assistant-ui/streaming-text": {
      types: "./dist/components/assistant-ui/elements/StreamingText.d.ts",
      import: "./dist/components/assistant-ui/elements/StreamingText.js"
    },
    "./assistant-ui/sup": {
      types: "./dist/components/assistant-ui/elements/Sup.d.ts",
      import: "./dist/components/assistant-ui/elements/Sup.js"
    },
    "./assistant-ui/guardrail-notice": {
      types: "./dist/components/assistant-ui/elements/GuardrailNotice.d.ts",
      import: "./dist/components/assistant-ui/elements/GuardrailNotice.js"
    },
    "./assistant-ui/reasoning-content": {
      types: "./dist/components/assistant-ui/elements/ReasoningContent.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningContent.js"
    },
    "./assistant-ui/context-display-root": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayRoot.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayRoot.js"
    },
    "./assistant-ui/source-glyph": {
      types: "./dist/components/assistant-ui/elements/SourceGlyph.d.ts",
      import: "./dist/components/assistant-ui/elements/SourceGlyph.js"
    },
    "./assistant-ui/empty-state-composer": {
      types: "./dist/components/assistant-ui/elements/EmptyStateComposer.d.ts",
      import: "./dist/components/assistant-ui/elements/EmptyStateComposer.js"
    },
    "./assistant-ui/image": {
      types: "./dist/components/assistant-ui/elements/Image.d.ts",
      import: "./dist/components/assistant-ui/elements/Image.js"
    },
    "./assistant-ui/feedback-dialog": {
      types: "./dist/components/assistant-ui/elements/FeedbackDialog.d.ts",
      import: "./dist/components/assistant-ui/elements/FeedbackDialog.js"
    },
    "./assistant-ui/context-display-value": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayValue.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayValue.js"
    },
    "./assistant-ui/shared-conversation": {
      types: "./dist/components/assistant-ui/elements/SharedConversation.d.ts",
      import: "./dist/components/assistant-ui/elements/SharedConversation.js"
    },
    "./assistant-ui/number-ticker": {
      types: "./dist/components/assistant-ui/elements/NumberTicker.d.ts",
      import: "./dist/components/assistant-ui/elements/NumberTicker.js"
    },
    "./assistant-ui/gemini-logo": {
      types: "./dist/components/assistant-ui/elements/GeminiLogo.d.ts",
      import: "./dist/components/assistant-ui/elements/GeminiLogo.js"
    },
    "./assistant-ui/reasoning-fade": {
      types: "./dist/components/assistant-ui/elements/ReasoningFade.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningFade.js"
    },
    "./assistant-ui/job-progress": {
      types: "./dist/components/assistant-ui/elements/JobProgress.d.ts",
      import: "./dist/components/assistant-ui/elements/JobProgress.js"
    },
    "./assistant-ui/stopped-run": {
      types: "./dist/components/assistant-ui/elements/StoppedRun.d.ts",
      import: "./dist/components/assistant-ui/elements/StoppedRun.js"
    },
    "./assistant-ui/conversation-map": {
      types: "./dist/components/assistant-ui/elements/ConversationMap.d.ts",
      import: "./dist/components/assistant-ui/elements/ConversationMap.js"
    },
    "./assistant-ui/geo-map": {
      types: "./dist/components/assistant-ui/elements/GeoMap.d.ts",
      import: "./dist/components/assistant-ui/elements/GeoMap.js"
    },
    "./assistant-ui/empty-state-suggestion": {
      types: "./dist/components/assistant-ui/elements/EmptyStateSuggestion.d.ts",
      import: "./dist/components/assistant-ui/elements/EmptyStateSuggestion.js"
    },
    "./assistant-ui/link-preview": {
      types: "./dist/components/assistant-ui/elements/LinkPreview.d.ts",
      import: "./dist/components/assistant-ui/elements/LinkPreview.js"
    },
    "./assistant-ui/option-list": {
      types: "./dist/components/assistant-ui/elements/OptionList.d.ts",
      import: "./dist/components/assistant-ui/elements/OptionList.js"
    },
    "./assistant-ui/agent-handoff": {
      types: "./dist/components/assistant-ui/elements/AgentHandoff.d.ts",
      import: "./dist/components/assistant-ui/elements/AgentHandoff.js"
    },
    "./assistant-ui/markdown-text": {
      types: "./dist/components/assistant-ui/elements/MarkdownText.d.ts",
      import: "./dist/components/assistant-ui/elements/MarkdownText.js"
    },
    "./assistant-ui/suggestions": {
      types: "./dist/components/assistant-ui/elements/Suggestions.d.ts",
      import: "./dist/components/assistant-ui/elements/Suggestions.js"
    },
    "./assistant-ui/tooltip-icon-button": {
      types: "./dist/components/assistant-ui/elements/TooltipIconButton.d.ts",
      import: "./dist/components/assistant-ui/elements/TooltipIconButton.js"
    },
    "./assistant-ui/speaker-identity": {
      types: "./dist/components/assistant-ui/elements/SpeakerIdentity.d.ts",
      import: "./dist/components/assistant-ui/elements/SpeakerIdentity.js"
    },
    "./assistant-ui/trace-waterfall": {
      types: "./dist/components/assistant-ui/elements/TraceWaterfall.d.ts",
      import: "./dist/components/assistant-ui/elements/TraceWaterfall.js"
    },
    "./assistant-ui/comparison-card": {
      types: "./dist/components/assistant-ui/elements/ComparisonCard.d.ts",
      import: "./dist/components/assistant-ui/elements/ComparisonCard.js"
    },
    "./assistant-ui/composer-menu-item": {
      types: "./dist/components/assistant-ui/elements/ComposerMenuItem.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerMenuItem.js"
    },
    "./assistant-ui/composer-bar": {
      types: "./dist/components/assistant-ui/elements/ComposerBar.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerBar.js"
    },
    "./assistant-ui/tool-timeline": {
      types: "./dist/components/assistant-ui/elements/ToolTimeline.d.ts",
      import: "./dist/components/assistant-ui/elements/ToolTimeline.js"
    },
    "./assistant-ui/diagram": {
      types: "./dist/components/assistant-ui/elements/Diagram.d.ts",
      import: "./dist/components/assistant-ui/elements/Diagram.js"
    },
    "./assistant-ui/edit-message": {
      types: "./dist/components/assistant-ui/elements/EditMessage.d.ts",
      import: "./dist/components/assistant-ui/elements/EditMessage.js"
    },
    "./assistant-ui/voice-orb": {
      types: "./dist/components/assistant-ui/elements/VoiceOrb.d.ts",
      import: "./dist/components/assistant-ui/elements/VoiceOrb.js"
    },
    "./assistant-ui/score-breakdown": {
      types: "./dist/components/assistant-ui/elements/ScoreBreakdown.d.ts",
      import: "./dist/components/assistant-ui/elements/ScoreBreakdown.js"
    },
    "./assistant-ui/flow-graph": {
      types: "./dist/components/assistant-ui/elements/FlowGraph.d.ts",
      import: "./dist/components/assistant-ui/elements/FlowGraph.js"
    },
    "./assistant-ui/empty-state-suggestions": {
      types: "./dist/components/assistant-ui/elements/EmptyStateSuggestions.d.ts",
      import: "./dist/components/assistant-ui/elements/EmptyStateSuggestions.js"
    },
    "./assistant-ui/agent-card": {
      types: "./dist/components/assistant-ui/elements/AgentCard.d.ts",
      import: "./dist/components/assistant-ui/elements/AgentCard.js"
    },
    "./assistant-ui/data-table": {
      types: "./dist/components/assistant-ui/elements/DataTable.d.ts",
      import: "./dist/components/assistant-ui/elements/DataTable.js"
    },
    "./assistant-ui/research-report": {
      types: "./dist/components/assistant-ui/elements/ResearchReport.d.ts",
      import: "./dist/components/assistant-ui/elements/ResearchReport.js"
    },
    "./assistant-ui/model-selector-list": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorList.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorList.js"
    },
    "./assistant-ui/swap-label": {
      types: "./dist/components/assistant-ui/elements/SwapLabel.d.ts",
      import: "./dist/components/assistant-ui/elements/SwapLabel.js"
    },
    "./assistant-ui/image-gallery": {
      types: "./dist/components/assistant-ui/elements/ImageGallery.d.ts",
      import: "./dist/components/assistant-ui/elements/ImageGallery.js"
    },
    "./assistant-ui/tool-group": {
      types: "./dist/components/assistant-ui/elements/ToolGroup.d.ts",
      import: "./dist/components/assistant-ui/elements/ToolGroup.js"
    },
    "./assistant-ui/spec-sheet": {
      types: "./dist/components/assistant-ui/elements/SpecSheet.d.ts",
      import: "./dist/components/assistant-ui/elements/SpecSheet.js"
    },
    "./assistant-ui/quota-banner": {
      types: "./dist/components/assistant-ui/elements/QuotaBanner.d.ts",
      import: "./dist/components/assistant-ui/elements/QuotaBanner.js"
    },
    "./assistant-ui/chat-panel": {
      types: "./dist/components/assistant-ui/elements/ChatPanel.d.ts",
      import: "./dist/components/assistant-ui/elements/ChatPanel.js"
    },
    "./assistant-ui/reasoning-panel": {
      types: "./dist/components/assistant-ui/elements/ReasoningPanel.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningPanel.js"
    },
    "./assistant-ui/regenerate-menu": {
      types: "./dist/components/assistant-ui/elements/RegenerateMenu.d.ts",
      import: "./dist/components/assistant-ui/elements/RegenerateMenu.js"
    },
    "./assistant-ui/empty-state": {
      types: "./dist/components/assistant-ui/elements/EmptyState.d.ts",
      import: "./dist/components/assistant-ui/elements/EmptyState.js"
    },
    "./assistant-ui/timeline": {
      types: "./dist/components/assistant-ui/elements/Timeline.d.ts",
      import: "./dist/components/assistant-ui/elements/Timeline.js"
    },
    "./assistant-ui/shiki-highlighter": {
      types: "./dist/components/assistant-ui/elements/ShikiHighlighter.d.ts",
      import: "./dist/components/assistant-ui/elements/ShikiHighlighter.js"
    },
    "./assistant-ui/task-state-icon": {
      types: "./dist/components/assistant-ui/elements/TaskStateIcon.d.ts",
      import: "./dist/components/assistant-ui/elements/TaskStateIcon.js"
    },
    "./assistant-ui/composer-send": {
      types: "./dist/components/assistant-ui/elements/ComposerSend.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerSend.js"
    },
    "./assistant-ui/task-card": {
      types: "./dist/components/assistant-ui/elements/TaskCard.d.ts",
      import: "./dist/components/assistant-ui/elements/TaskCard.js"
    },
    "./assistant-ui/sub": {
      types: "./dist/components/assistant-ui/elements/Sub.d.ts",
      import: "./dist/components/assistant-ui/elements/Sub.js"
    },
    "./assistant-ui/canvas-split": {
      types: "./dist/components/assistant-ui/elements/CanvasSplit.d.ts",
      import: "./dist/components/assistant-ui/elements/CanvasSplit.js"
    },
    "./assistant-ui/draft-restore": {
      types: "./dist/components/assistant-ui/elements/DraftRestore.d.ts",
      import: "./dist/components/assistant-ui/elements/DraftRestore.js"
    },
    "./assistant-ui/git-hub-icon": {
      types: "./dist/components/assistant-ui/elements/GitHubIcon.d.ts",
      import: "./dist/components/assistant-ui/elements/GitHubIcon.js"
    },
    "./assistant-ui/composer-attachments": {
      types: "./dist/components/assistant-ui/elements/ComposerAttachments.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerAttachments.js"
    },
    "./assistant-ui/model-selector-trigger": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorTrigger.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorTrigger.js"
    },
    "./assistant-ui/settings-panel": {
      types: "./dist/components/assistant-ui/elements/SettingsPanel.d.ts",
      import: "./dist/components/assistant-ui/elements/SettingsPanel.js"
    },
    "./assistant-ui/context-display-bar": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayBar.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayBar.js"
    },
    "./assistant-ui/connection-state": {
      types: "./dist/components/assistant-ui/elements/ConnectionState.d.ts",
      import: "./dist/components/assistant-ui/elements/ConnectionState.js"
    },
    "./assistant-ui/composer-model-item": {
      types: "./dist/components/assistant-ui/elements/ComposerModelItem.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerModelItem.js"
    },
    "./assistant-ui/shimmer-label": {
      types: "./dist/components/assistant-ui/elements/ShimmerLabel.d.ts",
      import: "./dist/components/assistant-ui/elements/ShimmerLabel.js"
    },
    "./assistant-ui/checkpoint-history": {
      types: "./dist/components/assistant-ui/elements/CheckpointHistory.d.ts",
      import: "./dist/components/assistant-ui/elements/CheckpointHistory.js"
    },
    "./assistant-ui/model-picker": {
      types: "./dist/components/assistant-ui/elements/ModelPicker.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelPicker.js"
    },
    "./assistant-ui/web-preview": {
      types: "./dist/components/assistant-ui/elements/WebPreview.d.ts",
      import: "./dist/components/assistant-ui/elements/WebPreview.js"
    },
    "./assistant-ui/context-display-trigger": {
      types: "./dist/components/assistant-ui/elements/ContextDisplayTrigger.d.ts",
      import: "./dist/components/assistant-ui/elements/ContextDisplayTrigger.js"
    },
    "./assistant-ui/share-meter": {
      types: "./dist/components/assistant-ui/elements/ShareMeter.d.ts",
      import: "./dist/components/assistant-ui/elements/ShareMeter.js"
    },
    "./assistant-ui/empty-state-greeting": {
      types: "./dist/components/assistant-ui/elements/EmptyStateGreeting.d.ts",
      import: "./dist/components/assistant-ui/elements/EmptyStateGreeting.js"
    },
    "./assistant-ui/launcher-bubble": {
      types: "./dist/components/assistant-ui/elements/LauncherBubble.d.ts",
      import: "./dist/components/assistant-ui/elements/LauncherBubble.js"
    },
    "./assistant-ui/mermaid-diagram": {
      types: "./dist/components/assistant-ui/elements/MermaidDiagram.d.ts",
      import: "./dist/components/assistant-ui/elements/MermaidDiagram.js"
    },
    "./assistant-ui/composer-menu": {
      types: "./dist/components/assistant-ui/elements/ComposerMenu.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerMenu.js"
    },
    "./assistant-ui/reasoning-trigger": {
      types: "./dist/components/assistant-ui/elements/ReasoningTrigger.d.ts",
      import: "./dist/components/assistant-ui/elements/ReasoningTrigger.js"
    },
    "./assistant-ui/terminal-block": {
      types: "./dist/components/assistant-ui/elements/TerminalBlock.d.ts",
      import: "./dist/components/assistant-ui/elements/TerminalBlock.js"
    },
    "./assistant-ui/onboarding": {
      types: "./dist/components/assistant-ui/elements/Onboarding.d.ts",
      import: "./dist/components/assistant-ui/elements/Onboarding.js"
    },
    "./assistant-ui/model-selector-root": {
      types: "./dist/components/assistant-ui/elements/ModelSelectorRoot.d.ts",
      import: "./dist/components/assistant-ui/elements/ModelSelectorRoot.js"
    },
    "./assistant-ui/composer-voice-button": {
      types: "./dist/components/assistant-ui/elements/ComposerVoiceButton.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerVoiceButton.js"
    },
    "./assistant-ui/composer-input": {
      types: "./dist/components/assistant-ui/elements/ComposerInput.d.ts",
      import: "./dist/components/assistant-ui/elements/ComposerInput.js"
    },
    "./assistant-ui/message-pair": {
      types: "./dist/components/assistant-ui/elements/MessagePair.d.ts",
      import: "./dist/components/assistant-ui/elements/MessagePair.js"
    },
    "./assistant-ui/recommendation-card": {
      types: "./dist/components/assistant-ui/elements/RecommendationCard.d.ts",
      import: "./dist/components/assistant-ui/elements/RecommendationCard.js"
    },
    "./assistant-ui/native/voice-conversation": {
      types: "./dist/components/assistant-ui/native/VoiceConversation.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceConversation.js"
    },
    "./assistant-ui/native/quote-block": {
      types: "./dist/components/assistant-ui/native/QuoteBlock.d.ts",
      import: "./dist/components/assistant-ui/native/QuoteBlock.js"
    },
    "./assistant-ui/native/context-display": {
      types: "./dist/components/assistant-ui/native/ContextDisplay.d.ts",
      import: "./dist/components/assistant-ui/native/ContextDisplay.js"
    },
    "./assistant-ui/native/agent-status": {
      types: "./dist/components/assistant-ui/native/AgentStatus.d.ts",
      import: "./dist/components/assistant-ui/native/AgentStatus.js"
    },
    "./assistant-ui/native/attachment-preview": {
      types: "./dist/components/assistant-ui/native/AttachmentPreview.d.ts",
      import: "./dist/components/assistant-ui/native/AttachmentPreview.js"
    },
    "./assistant-ui/native/syntax-highlighter": {
      types: "./dist/components/assistant-ui/native/SyntaxHighlighter.d.ts",
      import: "./dist/components/assistant-ui/native/SyntaxHighlighter.js"
    },
    "./assistant-ui/native/assistant-modal": {
      types: "./dist/components/assistant-ui/native/AssistantModal.d.ts",
      import: "./dist/components/assistant-ui/native/AssistantModal.js"
    },
    "./assistant-ui/native/sources": {
      types: "./dist/components/assistant-ui/native/Sources.d.ts",
      import: "./dist/components/assistant-ui/native/Sources.js"
    },
    "./assistant-ui/native/voice-connect-button": {
      types: "./dist/components/assistant-ui/native/VoiceConnectButton.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceConnectButton.js"
    },
    "./assistant-ui/native/message-timing": {
      types: "./dist/components/assistant-ui/native/MessageTiming.d.ts",
      import: "./dist/components/assistant-ui/native/MessageTiming.js"
    },
    "./assistant-ui/native/voice-disconnect-button": {
      types: "./dist/components/assistant-ui/native/VoiceDisconnectButton.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceDisconnectButton.js"
    },
    "./assistant-ui/native/context-display-runtime-root": {
      types: "./dist/components/assistant-ui/native/ContextDisplayRuntimeRoot.d.ts",
      import: "./dist/components/assistant-ui/native/ContextDisplayRuntimeRoot.js"
    },
    "./assistant-ui/native/selection-toolbar": {
      types: "./dist/components/assistant-ui/native/SelectionToolbar.d.ts",
      import: "./dist/components/assistant-ui/native/SelectionToolbar.js"
    },
    "./assistant-ui/native/directive-text": {
      types: "./dist/components/assistant-ui/native/DirectiveText.d.ts",
      import: "./dist/components/assistant-ui/native/DirectiveText.js"
    },
    "./assistant-ui/native/context-display-text": {
      types: "./dist/components/assistant-ui/native/ContextDisplayText.d.ts",
      import: "./dist/components/assistant-ui/native/ContextDisplayText.js"
    },
    "./assistant-ui/native/context-display-ring": {
      types: "./dist/components/assistant-ui/native/ContextDisplayRing.d.ts",
      import: "./dist/components/assistant-ui/native/ContextDisplayRing.js"
    },
    "./assistant-ui/native/thread-list": {
      types: "./dist/components/assistant-ui/native/ThreadList.d.ts",
      import: "./dist/components/assistant-ui/native/ThreadList.js"
    },
    "./assistant-ui/native/model-selector": {
      types: "./dist/components/assistant-ui/native/ModelSelector.d.ts",
      import: "./dist/components/assistant-ui/native/ModelSelector.js"
    },
    "./assistant-ui/native/voice-status-dot": {
      types: "./dist/components/assistant-ui/native/VoiceStatusDot.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceStatusDot.js"
    },
    "./assistant-ui/native/assistant-sidebar": {
      types: "./dist/components/assistant-ui/native/AssistantSidebar.d.ts",
      import: "./dist/components/assistant-ui/native/AssistantSidebar.js"
    },
    "./assistant-ui/native/composer-trigger-popover": {
      types: "./dist/components/assistant-ui/native/ComposerTriggerPopover.d.ts",
      import: "./dist/components/assistant-ui/native/ComposerTriggerPopover.js"
    },
    "./assistant-ui/native/context-display-root": {
      types: "./dist/components/assistant-ui/native/ContextDisplayRoot.d.ts",
      import: "./dist/components/assistant-ui/native/ContextDisplayRoot.js"
    },
    "./assistant-ui/native/conversation-map-aui": {
      types: "./dist/components/assistant-ui/native/ConversationMapAui.d.ts",
      import: "./dist/components/assistant-ui/native/ConversationMapAui.js"
    },
    "./assistant-ui/native/tool-fallback-root": {
      types: "./dist/components/assistant-ui/native/ToolFallbackRoot.d.ts",
      import: "./dist/components/assistant-ui/native/ToolFallbackRoot.js"
    },
    "./assistant-ui/native/voice-control": {
      types: "./dist/components/assistant-ui/native/VoiceControl.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceControl.js"
    },
    "./assistant-ui/native/mcp-config-dialog": {
      types: "./dist/components/assistant-ui/native/McpConfigDialog.d.ts",
      import: "./dist/components/assistant-ui/native/McpConfigDialog.js"
    },
    "./assistant-ui/native/composer-quote-preview": {
      types: "./dist/components/assistant-ui/native/ComposerQuotePreview.d.ts",
      import: "./dist/components/assistant-ui/native/ComposerQuotePreview.js"
    },
    "./assistant-ui/native/thread-list-sidebar": {
      types: "./dist/components/assistant-ui/native/ThreadListSidebar.d.ts",
      import: "./dist/components/assistant-ui/native/ThreadListSidebar.js"
    },
    "./assistant-ui/native/thread": {
      types: "./dist/components/assistant-ui/native/Thread.d.ts",
      import: "./dist/components/assistant-ui/native/Thread.js"
    },
    "./assistant-ui/native/voice-orb": {
      types: "./dist/components/assistant-ui/native/VoiceOrb.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceOrb.js"
    },
    "./assistant-ui/native/tool-group": {
      types: "./dist/components/assistant-ui/native/ToolGroup.d.ts",
      import: "./dist/components/assistant-ui/native/ToolGroup.js"
    },
    "./assistant-ui/native/task-card": {
      types: "./dist/components/assistant-ui/native/TaskCard.d.ts",
      import: "./dist/components/assistant-ui/native/TaskCard.js"
    },
    "./assistant-ui/native/voice-mute-button": {
      types: "./dist/components/assistant-ui/native/VoiceMuteButton.d.ts",
      import: "./dist/components/assistant-ui/native/VoiceMuteButton.js"
    },
    "./assistant-ui/native/context-display-bar": {
      types: "./dist/components/assistant-ui/native/ContextDisplayBar.d.ts",
      import: "./dist/components/assistant-ui/native/ContextDisplayBar.js"
    },
    "./assistant-ui/native/mermaid-diagram": {
      types: "./dist/components/assistant-ui/native/MermaidDiagram.d.ts",
      import: "./dist/components/assistant-ui/native/MermaidDiagram.js"
    },
    "./assistant-ui/native/reasoning": {
      types: "./dist/components/assistant-ui/native/Reasoning.d.ts",
      import: "./dist/components/assistant-ui/native/Reasoning.js"
    },
    "./assistant-ui/native/followup-suggestions-row": {
      types: "./dist/components/assistant-ui/native/FollowupSuggestionsRow.d.ts",
      import: "./dist/components/assistant-ui/native/FollowupSuggestionsRow.js"
    },
    "./assistant-ui/mermaid-zoom": {
      types: "./dist/components/assistant-ui/elements/MermaidZoom.d.ts",
      import: "./dist/components/assistant-ui/elements/MermaidZoom.js"
    },
    "./assistant-ui/diff-viewer": {
      types: "./dist/components/assistant-ui/elements/DiffViewer.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewer.js"
    },
    "./assistant-ui/diff-viewer-file-badge": {
      types: "./dist/components/assistant-ui/elements/DiffViewerFileBadge.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerFileBadge.js"
    },
    "./assistant-ui/diff-viewer-stats": {
      types: "./dist/components/assistant-ui/elements/DiffViewerStats.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerStats.js"
    },
    "./assistant-ui/diff-viewer-file": {
      types: "./dist/components/assistant-ui/elements/DiffViewerFile.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerFile.js"
    },
    "./assistant-ui/diff-viewer-content": {
      types: "./dist/components/assistant-ui/elements/DiffViewerContent.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerContent.js"
    },
    "./assistant-ui/diff-viewer-header": {
      types: "./dist/components/assistant-ui/elements/DiffViewerHeader.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerHeader.js"
    },
    "./assistant-ui/diff-viewer-line": {
      types: "./dist/components/assistant-ui/elements/DiffViewerLine.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerLine.js"
    },
    "./assistant-ui/diff-viewer-split-line": {
      types: "./dist/components/assistant-ui/elements/DiffViewerSplitLine.d.ts",
      import: "./dist/components/assistant-ui/elements/DiffViewerSplitLine.js"
    },
    "./assistant-ui/eve-ask-question-toolkit": {
      types: "./dist/components/assistant-ui/eveAskQuestionToolkit.d.ts",
      import: "./dist/components/assistant-ui/eveAskQuestionToolkit.js"
    },
    "./assistant-ui/markdown.css": "./dist/assistant-ui/markdown.css",
    "./assistant-ui/geo-map.css": "./dist/assistant-ui/geo-map.css",
    "./assistant-ui/native/task-group": {
      types: "./dist/components/assistant-ui/native/TaskGroup.d.ts",
      import: "./dist/components/assistant-ui/native/TaskGroup.js"
    },
    "./assistant-ui/native/task-tray": {
      types: "./dist/components/assistant-ui/native/TaskTray.d.ts",
      import: "./dist/components/assistant-ui/native/TaskTray.js"
    },
    "./virtual-table": {
      types: "./dist/components/virtual-table/index.d.ts",
      import: "./dist/components/virtual-table/index.js"
    },
    "./color-picker": {
      types: "./dist/components/color-picker/index.d.ts",
      import: "./dist/components/color-picker/index.js"
    },
    "./file-upload": {
      types: "./dist/components/file-upload/index.d.ts",
      import: "./dist/components/file-upload/index.js"
    },
    "./image-crop": {
      types: "./dist/components/image-crop/index.d.ts",
      import: "./dist/components/image-crop/index.js"
    },
    "./image-viewer": {
      types: "./dist/components/image-viewer/index.d.ts",
      import: "./dist/components/image-viewer/index.js"
    },
    "./editor": {
      types: "./dist/components/editor/index.d.ts",
      import: "./dist/components/editor/index.js"
    },
    "./tree": {
      types: "./dist/components/tree/index.d.ts",
      import: "./dist/components/tree/index.js"
    },
    "./data-grid": {
      types: "./dist/components/data-grid/index.d.ts",
      import: "./dist/components/data-grid/index.js"
    },
    "./virtual-data-grid": {
      types: "./dist/components/virtual-data-grid/index.d.ts",
      import: "./dist/components/virtual-data-grid/index.js"
    },
    "./event-calendar": {
      types: "./dist/components/event-calendar/index.d.ts",
      import: "./dist/components/event-calendar/index.js"
    },
    "./event-calendar.css": "./dist/event-calendar.css",
    "./gantt": {
      types: "./dist/components/gantt/index.d.ts",
      import: "./dist/components/gantt/index.js"
    },
    "./json-render": {
      types: "./dist/components/json-render/index.d.ts",
      import: "./dist/components/json-render/index.js"
    },
    "./json-render/catalog": {
      types: "./dist/components/json-render/catalog.d.ts",
      import: "./dist/components/json-render/catalog.js"
    },
    "./analytics": {
      types: "./dist/components/analytics/index.d.ts",
      import: "./dist/components/analytics/index.js"
    }
  },
  publishConfig: {
    access: "public",
    registry: "https://registry.npmjs.org/"
  },
  devDependencies: {
    "@alexgorbatchev/storybook-test-runner-bun": "1.1.6",
    "@assistant-ui/ai-sdk": "0.0.26",
    "@assistant-ui/generative-ui": "0.0.20",
    "@assistant-ui/react": "0.16.0",
    "@assistant-ui/react-markdown": "0.14.31",
    "@assistant-ui/react-mcp": "0.1.33",
    "@assistant-ui/react-syntax-highlighter": "0.14.8",
    "@assistant-ui/store": "0.3.26",
    "@base-ui/react": "^1.10.0",
    "@base-ui/utils": "0.6.0",
    "@date-fns/tz": "1.5.0",
    "@daypicker/persian": "^10.0.3",
    "@daypicker/react": "^10.0.3",
    "@fontsource-variable/jetbrains-mono": "^6.0.0",
    "@headless-tree/core": "1.8.1",
    "@headless-tree/react": "1.8.1",
    "@hookform/resolvers": "7.0.29",
    "@json-render/core": "0.24.0",
    "@json-render/react": "0.24.0",
    "@oxlint/plugins": "1.99.0",
    "@playwright/test": "1.66.1",
    "@rsbuild/core": "2.3.10",
    "@rsbuild/plugin-react": "2.1.1",
    "@shadcn/react": "0.3.1",
    "@storybook/addon-a11y": "^11.1.0",
    "@storybook/addon-docs": "^11.1.0",
    "@tailwindcss/postcss": "4.3.5",
    "@tailwindcss/vite": "^4.3.5",
    "@tanstack/hotkeys": "1.1.0",
    "@tanstack/react-store": "0.11.4",
    "@tanstack/react-table": "9.3.8",
    "@tanstack/react-virtual": "3.15.4",
    "@tanstack/table-core": "9.3.8",
    "@testing-library/react": "^16.3.3",
    "@tiptap/core": "3.35.3",
    "@tiptap/pm": "3.35.3",
    "@tiptap/react": "3.35.3",
    "@tiptap/starter-kit": "3.35.3",
    "@types/bun": "^1.5.0",
    "@types/cssesc": "3.0.2",
    "@types/leaflet": "^1.9.23",
    "@types/react": "^19.3.4",
    "@types/react-big-calendar": "1.16.3",
    "@types/react-dom": "^19.3.0",
    "@types/react-syntax-highlighter": "^15.5.13",
    "@typescript/native": "npm:typescript@^7.1.2",
    "@vitejs/plugin-react": "^6.4.0",
    "@vitest/browser": "5.1.2",
    "@vitest/browser-playwright": "^5.1.2",
    "@vitest/coverage-istanbul": "5.1.2",
    "@vitest/coverage-v8": "^5.1.2",
    "@vitest/istanbul-lib-coverage": "2.2.0",
    "@vitest/istanbul-lib-source-maps": "2.2.0",
    anser: "2.4.0",
    "axe-core": "4.14.1",
    "beautiful-mermaid": "^1.1.3",
    bun: "1.5.0",
    "bun-plugin-tailwind": "^0.1.2",
    "chrono-node": "^2.10.3",
    "class-variance-authority": "^0.7.1",
    clsx: "^2.1.1",
    cmdk: "^1.1.1",
    "colorjs.io": "0.7.1",
    commander: "^15.1.0",
    cssesc: "3.0.0",
    "date-fns": "4.4.0",
    diff: "10.0.1",
    "embla-carousel-autoplay": "8.6.0",
    "embla-carousel-react": "^8.6.0",
    "es-toolkit": "1.54.0",
    execa: "10.2.1",
    "heat-graph": "0.0.30",
    "input-otp": "1.5.0",
    "istanbul-lib-instrument": "6.0.3",
    leaflet: "^1.9.4",
    "lucide-react": "^1.96.0",
    "monocart-coverage-reports": "3.3.3",
    motion: "15.0.3",
    oxlint: "^1.99.0",
    "parse-diff": "0.14.0",
    playwright: "1.66.1",
    "react-big-calendar": "1.20.0",
    "react-colorful": "5.9.0",
    "react-dropzone": "20.2.3",
    "react-hook-form": "7.94.0",
    "react-image-crop": "12.0.1",
    "react-markdown": "^10.1.0",
    "react-resizable-panels": "^4.28.1",
    "react-shiki": "^0.11.3",
    "react-syntax-highlighter": "^16.1.2",
    recharts: "3.11.3",
    "remark-gfm": "^4.0.1",
    shiki: "^4.8.2",
    sonner: "2.0.8",
    storybook: "^11.1.0",
    "storybook-react-rsbuild": "4.1.0",
    "strip-ansi": "8.0.0",
    "tailwind-merge": "^3.7.3",
    tailwindcss: "^4.3.5",
    "ts-unused": "github:alexgorbatchev/ts-unused#05b1a932e19ad2b66c71fc31c10889f1107f3d5f",
    "tw-animate-css": "^1.5.0",
    typescript: "npm:@typescript/typescript6@^6.0.2",
    "usehooks-ts": "^3.1.1",
    vite: "^8.4.6",
    vitest: "^5.1.2",
    "vitest-browser-react": "^2.3.0",
    zod: "4.6.7",
    zustand: "5.1.1"
  },
  peerDependencies: {
    "@assistant-ui/ai-sdk": "0.0.26",
    "@assistant-ui/generative-ui": "0.0.20",
    "@assistant-ui/react": "0.16.0",
    "@assistant-ui/react-markdown": "0.14.31",
    "@assistant-ui/react-mcp": "0.1.33",
    "@assistant-ui/react-syntax-highlighter": "0.14.8",
    "@assistant-ui/store": "^0.3.26",
    "@base-ui/react": "^1.10.0",
    "@base-ui/utils": "0.6.0",
    "@date-fns/tz": "^1.5.0",
    "@daypicker/persian": "^10.0.3",
    "@daypicker/react": "^10.0.3",
    "@fontsource-variable/jetbrains-mono": "^6.0.0",
    "@headless-tree/core": "^1.8.1",
    "@headless-tree/react": "^1.8.1",
    "@json-render/core": "0.24.0",
    "@json-render/react": "0.24.0",
    "@shadcn/react": "0.3.1",
    "@tanstack/hotkeys": "1.1.0",
    "@tanstack/react-table": "9.3.8",
    "@tanstack/react-virtual": "^3.15.4",
    "@tiptap/core": "^3.35.3",
    "@tiptap/pm": "^3.35.3",
    "@tiptap/react": "^3.35.3",
    "@tiptap/starter-kit": "^3.35.3",
    "@types/react-big-calendar": "^1.16.3",
    anser: "2.4.0",
    "beautiful-mermaid": "^1.1.3",
    "class-variance-authority": "^0.7.1",
    clsx: "^2.1.1",
    cmdk: "^1.1.1",
    "colorjs.io": "0.7.1",
    cssesc: "3.0.0",
    "date-fns": "^4.4.0",
    diff: "10.0.1",
    "embla-carousel-react": "^8.6.0",
    "es-toolkit": "1.54.0",
    "heat-graph": "0.0.30",
    "input-otp": "1.5.0",
    leaflet: "^1.9.4",
    "lucide-react": "^1.96.0",
    "parse-diff": "0.14.0",
    react: "^19.3.0",
    "react-colorful": "^5.9.0",
    "react-dom": "^19.3.0",
    "react-dropzone": "^20.2.3",
    "react-image-crop": "^12.0.1",
    "react-markdown": "^10.1.0",
    "react-resizable-panels": "^4.28.1",
    "react-shiki": "^0.11.3",
    "react-syntax-highlighter": "^16.1.2",
    recharts: "3.11.3",
    "remark-gfm": "^4.0.1",
    shiki: "^4.8.2",
    sonner: "2.0.8",
    "strip-ansi": "8.0.0",
    "tailwind-merge": "^3.7.3",
    "tw-animate-css": "^1.5.0",
    "usehooks-ts": "^3.1.1",
    zustand: "5.1.1"
  },
  peerDependenciesMeta: {
    recharts: {
      optional: true
    },
    cssesc: {
      optional: true
    },
    "es-toolkit": {
      optional: true
    },
    "@daypicker/react": {
      optional: true
    },
    "@daypicker/persian": {
      optional: true
    },
    "embla-carousel-react": {
      optional: true
    },
    cmdk: {
      optional: true
    },
    "react-resizable-panels": {
      optional: true
    },
    "@fontsource-variable/jetbrains-mono": {
      optional: true
    },
    "@assistant-ui/ai-sdk": {
      optional: true
    },
    "@assistant-ui/generative-ui": {
      optional: true
    },
    "@assistant-ui/react": {
      optional: true
    },
    "@assistant-ui/react-markdown": {
      optional: true
    },
    "@assistant-ui/react-mcp": {
      optional: true
    },
    "@assistant-ui/react-syntax-highlighter": {
      optional: true
    },
    "@assistant-ui/store": {
      optional: true
    },
    "beautiful-mermaid": {
      optional: true
    },
    "heat-graph": {
      optional: true
    },
    leaflet: {
      optional: true
    },
    "react-markdown": {
      optional: true
    },
    "react-shiki": {
      optional: true
    },
    "react-syntax-highlighter": {
      optional: true
    },
    "remark-gfm": {
      optional: true
    },
    shiki: {
      optional: true
    },
    "strip-ansi": {
      optional: true
    },
    zustand: {
      optional: true
    },
    anser: {
      optional: true
    },
    diff: {
      optional: true
    },
    "parse-diff": {
      optional: true
    },
    "colorjs.io": {
      optional: true
    },
    "@tanstack/react-virtual": {
      optional: true
    },
    "react-dropzone": {
      optional: true
    },
    "react-image-crop": {
      optional: true
    },
    "react-colorful": {
      optional: true
    },
    "@headless-tree/core": {
      optional: true
    },
    "@headless-tree/react": {
      optional: true
    },
    "@tiptap/core": {
      optional: true
    },
    "@tiptap/react": {
      optional: true
    },
    "@tiptap/pm": {
      optional: true
    },
    "@tiptap/starter-kit": {
      optional: true
    },
    "date-fns": {
      optional: true
    },
    "@date-fns/tz": {
      optional: true
    },
    "@tanstack/hotkeys": {
      optional: true
    },
    "@tanstack/react-table": {
      optional: true
    },
    "@types/react-big-calendar": {
      optional: true
    },
    "@json-render/core": {
      optional: true
    },
    "@json-render/react": {
      optional: true
    },
    "@base-ui/react": {
      optional: true
    },
    "@base-ui/utils": {
      optional: true
    },
    "@shadcn/react": {
      optional: true
    },
    "class-variance-authority": {
      optional: true
    },
    clsx: {
      optional: true
    },
    "input-otp": {
      optional: true
    },
    "lucide-react": {
      optional: true
    },
    sonner: {
      optional: true
    },
    "tailwind-merge": {
      optional: true
    },
    "tw-animate-css": {
      optional: true
    },
    "usehooks-ts": {
      optional: true
    }
  },
  packageManager: "bun@1.5.0",
  patchedDependencies: {
    "@shadcn/react@0.3.1": "patches/@shadcn%2Freact@0.3.1.patch",
    "sonner@2.0.8": "patches/sonner@2.0.8.patch",
    "input-otp@1.5.0": "patches/input-otp@1.5.0.patch",
    "uncontrollable@7.2.1": "patches/uncontrollable@7.2.1.patch",
    "storybook@11.1.0": "patches/storybook@11.1.0.patch",
    "@headless-tree/core@1.8.1": "patches/@headless-tree%2Fcore@1.8.1.patch",
    "@alexgorbatchev/storybook-test-runner-bun@1.1.6": "patches/@alexgorbatchev%2Fstorybook-test-runner-bun@1.1.6.patch"
  }
};

// cli/createWorkspace.ts
import { mkdir, rm } from "fs/promises";
import { basename, resolve } from "path";
async function createWorkspace(directory, templateDirectory) {
  const destination = resolve(directory);
  const files = await Array.fromAsync(new Bun.Glob("**/*").scan({ cwd: templateDirectory, dot: true, onlyFiles: true }));
  if (!files.length)
    throw new Error("Prototype templates are missing. Reinstall @alexgorbatchev/shadcn.");
  await mkdir(resolve(destination, ".."), { recursive: true });
  await mkdir(destination);
  try {
    for (const file of files) {
      await Bun.write(resolve(destination, file === "gitignore" ? ".gitignore" : file), Bun.file(resolve(templateDirectory, file)));
    }
    const peers = package_default.peerDependencies;
    const development = package_default.devDependencies;
    await Bun.write(resolve(destination, "package.json"), JSON.stringify({
      name: basename(destination).toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      private: true,
      type: "module",
      packageManager: package_default.packageManager,
      dependencies: {
        [package_default.name]: package_default.version,
        react: peers.react,
        "react-dom": peers["react-dom"],
        "@base-ui/react": peers["@base-ui/react"],
        "@base-ui/utils": peers["@base-ui/utils"],
        "class-variance-authority": peers["class-variance-authority"],
        clsx: peers.clsx,
        "lucide-react": peers["lucide-react"],
        "tailwind-merge": peers["tailwind-merge"],
        "tw-animate-css": peers["tw-animate-css"],
        "usehooks-ts": peers["usehooks-ts"]
      },
      devDependencies: {
        vite: development.vite,
        "@vitejs/plugin-react": development["@vitejs/plugin-react"],
        "@tailwindcss/vite": development["@tailwindcss/vite"],
        tailwindcss: development.tailwindcss,
        "@types/react": development["@types/react"],
        "@types/react-dom": development["@types/react-dom"],
        "@types/bun": development["@types/bun"]
      }
    }, null, 2) + `
`);
  } catch (error) {
    await rm(destination, { recursive: true, force: true });
    throw error;
  }
  return destination;
}

// cli/runWorkspace.ts
import { resolve as resolve2 } from "path";
import { homedir } from "os";

// cli/formatOutput.ts
function formatOutput(text, home) {
  return text.replaceAll(home, (match, offset, source) => {
    const before = source[offset - 1];
    const after = source[offset + match.length];
    return (!before || /[\s"'=(]/.test(before)) && (!after || /[/\\\s"'):]/.test(after)) ? "~" : match;
  });
}

// cli/runWorkspace.ts
async function runWorkspace(directory, action, port) {
  const cwd = resolve2(directory);
  const vite = resolve2(cwd, "node_modules/vite/bin/vite.js");
  if (!await Bun.file(resolve2(cwd, "vite.config.ts")).exists()) {
    throw new Error(`No prototype workspace at ${cwd}. Create one with shadcn-prototype workspace create <directory>.`);
  }
  if (!await Bun.file(vite).exists()) {
    throw new Error(`Dependencies are missing in ${cwd}. Run bun install in that directory first.`);
  }
  const args = action === "build" ? ["build"] : ["--host", "127.0.0.1", "--port", String(port), "--strictPort"];
  const child = Bun.spawn([process.execPath, vite, ...args], { cwd, stdin: "inherit", stdout: "pipe", stderr: "pipe" });
  const stop = () => child.kill("SIGTERM");
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  try {
    const forward = async (stream, output) => {
      const decoder = new TextDecoder;
      let pending = "";
      for await (const bytes of stream) {
        pending += decoder.decode(bytes, { stream: true });
        const end = pending.lastIndexOf(`
`);
        if (end >= 0) {
          output.write(formatOutput(pending.slice(0, end + 1), homedir()));
          pending = pending.slice(end + 1);
        }
      }
      output.write(formatOutput(pending + decoder.decode(), homedir()));
    };
    await Promise.all([forward(child.stdout, process.stdout), forward(child.stderr, process.stderr)]);
    return await child.exited;
  } finally {
    child.kill("SIGTERM");
    await child.exited;
    process.removeListener("SIGINT", stop);
    process.removeListener("SIGTERM", stop);
  }
}

// cli/createProgram.ts
function createProgram(options) {
  const width = Number.isFinite(options.width) && options.width >= 1 ? Math.floor(options.width) : 100;
  const program = new Command("shadcn-prototype").description("Create and preview editable React mockups.").version(package_default.version).exitOverride().showHelpAfterError();
  program.configureOutput({ writeOut: options.writeOut, writeErr: options.writeErr });
  program.configureHelp({
    helpWidth: width,
    minWidthToWrap: 1,
    displayWidth: Bun.stringWidth,
    formatHelp(command, helper) {
      const wrap = (text) => options.isAgent ? text : helper.boxWrap(text, width);
      const formatItem = (term, description, prefix = "  ", continuation = "  ") => {
        const prefixWidth = helper.displayWidth(prefix);
        const descriptionColumn = Math.max(prefixWidth + 2, Math.min(45, Math.floor(width / 2)));
        const termWidth = descriptionColumn - 4;
        const connect = (line) => continuation + line.slice(continuation.length);
        if (prefixWidth + helper.displayWidth(term) + 2 > descriptionColumn) {
          const wrappedTerm = helper.boxWrap(term, Math.max(1, width - prefixWidth)).split(`
`).map((line, index) => `${index === 0 ? prefix : continuation}${line}`).join(`
`);
          if (!description)
            return wrappedTerm;
          const wrappedDescription = helper.formatItem("", termWidth, description, helper).split(`
`).map(connect);
          return [wrappedTerm, ...wrappedDescription].join(`
`);
        }
        return helper.formatItem(`${prefix.slice(2)}${term}`, termWidth, description, helper).split(`
`).map((line, index) => index === 0 ? line : connect(line)).join(`
`);
      };
      const lines = [wrap(`Usage: ${helper.commandUsage(command)}`), "", wrap(command.description()), "", "Options:"];
      for (const option of helper.visibleOptions(command)) {
        lines.push(options.isAgent ? `  ${option.flags}  ${option.description}` : formatItem(option.flags, option.description));
      }
      const visit = (parent, prefix) => {
        const commands = helper.visibleCommands(parent);
        for (const [index, child] of commands.entries()) {
          const isLast = index === commands.length - 1;
          const marker = options.isAgent ? "- " : isLast ? "\u2570\u2500 " : "\u251C\u2500 ";
          const term = helper.subcommandTerm(child);
          const continuation = `${prefix}${options.isAgent ? "  " : isLast ? "   " : "\u2502  "}`;
          lines.push(options.isAgent ? `${prefix}${marker}${term}: ${child.description()}` : formatItem(term, child.description(), `${prefix}${marker}`, continuation));
          visit(child, continuation);
        }
      };
      if (command.commands.length) {
        lines.push("", "Commands:");
        visit(command, "  ");
      }
      const body = lines.join(`
`) + `
`;
      return options.isAgent ? "ALERT: Agents must read `AGENT=1 shadcn-prototype skill` before using this tool.\n" + body : body;
    }
  });
  program.command("skill").description("Show the agent skill installation instructions.").action(() => {
    options.writeOut(`Install the shadcn-prototype skill using the Skills CLI:

  npx skills add alexgorbatchev/shadcn --skill shadcn-prototype

Skill:

  https://github.com/alexgorbatchev/shadcn/tree/main/skills/shadcn-prototype
`);
  });
  const workspace = program.command("workspace").description("Manage local prototype workspaces.");
  workspace.command("create <directory>").description("Create a workspace with three runnable recipes.").action(async (directory) => {
    const destination = await createWorkspace(directory, options.templateDirectory);
    options.writeOut(`Created ${destination}
Run bun install in that directory, then shadcn-prototype workspace start .
`);
  });
  workspace.command("start [directory]").description("Preview a workspace with live updates.").option("-p, --port <number>", "Preview port (0 chooses an available port).", (value) => {
    const number = Number(value);
    if (!/^\d+$/.test(value) || !Number.isInteger(number) || number < 0 || number > 65535) {
      throw new InvalidArgumentError("Port must be an integer between 0 and 65535.");
    }
    return number;
  }, 5173).action(async (directory = ".", flags) => {
    process.exitCode = await runWorkspace(directory, "start", flags.port);
  });
  workspace.command("build [directory]").description("Build a workspace for static hosting.").action(async (directory = ".") => {
    process.exitCode = await runWorkspace(directory, "build", 0);
  });
  return program;
}

// cli/main.ts
async function main(options = {
  argv: process.argv,
  agent: process.env.AGENT,
  home: homedir2(),
  width: process.stdout.columns || Number(process.env.COLUMNS) || 100,
  writeOut: (text) => process.stdout.write(text),
  writeErr: (text) => process.stderr.write(text)
}) {
  const isAgent = ["1", "true", "yes"].includes(options.agent ?? "");
  const program = createProgram({
    templateDirectory: resolve3(import.meta.dirname, "../templates/prototype"),
    isAgent,
    width: options.width,
    writeOut: (text) => options.writeOut(formatOutput(text, options.home)),
    writeErr: (text) => options.writeErr(formatOutput(text, options.home))
  });
  try {
    await program.parseAsync(options.argv);
    return Number(process.exitCode ?? 0);
  } catch (error) {
    if (error instanceof CommanderError)
      return error.exitCode;
    const message = error instanceof Error ? isAgent ? error.stack ?? error.message : error.message : String(error);
    options.writeErr(formatOutput(`ERR: ${message}
`, options.home));
    return 1;
  }
}
if (import.meta.main)
  process.exitCode = await main();
export {
  main
};
