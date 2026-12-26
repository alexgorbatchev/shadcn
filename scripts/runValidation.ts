import { runTestCommand, withTestController } from "./runTestCommand";

await withTestController(async (controller) => {
  await runTestCommand(process.argv.slice(2), { stdio: "inherit", cancelSignal: controller.signal });
});
