import type { JSX } from "react";
import { useAuiState, useVoiceControls, useVoiceState } from "@assistant-ui/react";
import {
  AudioLinesIcon,
  BotIcon,
  CaptionsIcon,
  HeadphonesIcon,
  MicIcon,
  PhoneIcon,
  PhoneOffIcon,
  PlugIcon,
  Volume2Icon,
} from "lucide-react";
import { Button } from "../../../../../Button.js";
import type { IVoiceFixtureDriver } from "./createVoiceFixtureDriver.js";

interface IVoiceFixtureControlsProps {
  driver: IVoiceFixtureDriver;
}
export function VoiceFixtureControls({ driver }: IVoiceFixtureControlsProps): JSX.Element {
  const { connect } = useVoiceControls();
  const voice = useVoiceState();
  const isBlocked = useAuiState(
    (state) => state.thread.isRunning || state.thread.messages.at(-1)?.status?.type === "requires-action",
  );
  const hasSession = voice !== undefined && voice.status.type !== "ended";
  return (
    <div
      data-testid="VoiceFixtureControls"
      role="group"
      aria-label="Simulate voice events"
      className="flex flex-wrap items-center gap-2"
    >
      <p className="basis-full text-sm text-muted-foreground">Simulate voice events</p>
      <Button variant="outline" disabled={hasSession || isBlocked} onClick={connect}>
        <PhoneIcon aria-hidden="true" data-icon="inline-start" />
        Start voice session
      </Button>
      <Button
        variant="outline"
        disabled={hasSession || isBlocked}
        onClick={() => {
          connect();
          driver.connected();
          driver.transcript("user", "First spoken turn");
        }}
      >
        <CaptionsIcon aria-hidden="true" data-icon="inline-start" />
        Start with transcript
      </Button>
      <Button variant="outline" disabled={!hasSession} onClick={driver.connected}>
        <PlugIcon aria-hidden="true" data-icon="inline-start" />
        Provider connected
      </Button>
      <Button variant="outline" disabled={!hasSession} onClick={driver.speaking}>
        <AudioLinesIcon aria-hidden="true" data-icon="inline-start" />
        Provider speaking
      </Button>
      <Button variant="outline" disabled={!hasSession} onClick={driver.listening}>
        <HeadphonesIcon aria-hidden="true" data-icon="inline-start" />
        Provider listening
      </Button>
      <Button
        variant="outline"
        disabled={!hasSession}
        onClick={() => driver.transcript("user", "Inspect the workspace")}
      >
        <MicIcon aria-hidden="true" data-icon="inline-start" />
        Provider user transcript
      </Button>
      <Button
        variant="outline"
        disabled={!hasSession}
        onClick={() => driver.transcript("assistant", "The workspace has been inspected")}
      >
        <BotIcon aria-hidden="true" data-icon="inline-start" />
        Provider assistant transcript
      </Button>
      <Button variant="outline" disabled={!hasSession} onClick={() => driver.volume(0.75)}>
        <Volume2Icon aria-hidden="true" data-icon="inline-start" />
        Provider volume
      </Button>
      <Button variant="outline" disabled={!hasSession} onClick={driver.end}>
        <PhoneOffIcon aria-hidden="true" data-icon="inline-start" />
        Provider ended
      </Button>
    </div>
  );
}
