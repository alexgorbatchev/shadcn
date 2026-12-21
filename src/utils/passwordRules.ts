type PasswordRulesAttributes = {
  /** Apple's password rules language; React passes this unknown lowercase attribute through to the DOM. */
  passwordrules: string;
};

/**
 * Builds the `passwordrules` attribute for a new-password input so password generators produce a value the
 * length limits accept. Spread the result onto the input; React's input types do not declare the attribute.
 */
function passwordRules(minLength: number, maxLength?: number): PasswordRulesAttributes {
  const rules = [`minlength: ${minLength};`];
  if (maxLength !== undefined) rules.push(`maxlength: ${maxLength};`);
  return { passwordrules: rules.join(" ") };
}

export { passwordRules };
