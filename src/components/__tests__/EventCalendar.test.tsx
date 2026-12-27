import { expect, onTestFinished, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { EventCalendar } from "../event-calendar/EventCalendar.js";
import "../../../.storybook/preview.css";
import "../event-calendar/event-calendar.css";

test("uncontrolled calendar navigates and selects events without React warnings", async () => {
  const warnings = vi.spyOn(console, "warn");
  const errors = vi.spyOn(console, "error");
  onTestFinished(() => {
    warnings.mockRestore();
    errors.mockRestore();
  });
  const event = { title: "Design review", start: new Date(2026, 9, 22, 10), end: new Date(2026, 9, 22, 11) };
  const onNavigate = vi.fn();
  const onView = vi.fn();
  const onSelectEvent = vi.fn();
  const screen = await render(
    <EventCalendar
      label="Team calendar"
      events={[event]}
      defaultDate={new Date(2026, 9, 22)}
      defaultView="month"
      views={["month", "week", "agenda"]}
      onNavigate={onNavigate}
      onView={onView}
      onSelectEvent={onSelectEvent}
    />,
  );
  await screen.getByRole("button", { name: "Design review" }).click();
  expect(onSelectEvent).toHaveBeenCalledWith(event, expect.anything());
  await screen.getByRole("button", { name: "Next" }).click();
  await expect.element(screen.getByRole("heading")).toHaveTextContent("November 2026");
  expect(onNavigate).toHaveBeenLastCalledWith(expect.any(Date), "month", "NEXT");
  await screen.getByRole("button", { name: "Back" }).click();
  await expect.element(screen.getByRole("heading")).toHaveTextContent("October 2026");
  await screen.getByRole("button", { name: "Week", exact: true }).click();
  expect(onView).toHaveBeenLastCalledWith("week");
  await expect
    .element(screen.getByRole("button", { name: "Week", exact: true }))
    .toHaveAttribute("aria-pressed", "true");
  await screen.unmount();
  expect(warnings).not.toHaveBeenCalled();
  expect(errors).not.toHaveBeenCalled();
});

test("controlled calendar waits for its owner to commit date and view changes", async () => {
  const onNavigate = vi.fn();
  const onView = vi.fn();
  const date = new Date(2026, 9, 22);
  const screen = await render(
    <EventCalendar
      label="Controlled calendar"
      date={date}
      view="month"
      events={[]}
      views={["month", "week"]}
      onNavigate={onNavigate}
      onView={onView}
    />,
  );
  await screen.getByRole("button", { name: "Next" }).click();
  expect(onNavigate).toHaveBeenLastCalledWith(expect.any(Date), "month", "NEXT");
  await expect.element(screen.getByRole("heading")).toHaveTextContent("October 2026");
  await screen.getByRole("button", { name: "Week", exact: true }).click();
  expect(onView).toHaveBeenLastCalledWith("week");
  await expect
    .element(screen.getByRole("button", { name: "Month", exact: true }))
    .toHaveAttribute("aria-pressed", "true");
  await screen.rerender(
    <EventCalendar
      label="Controlled calendar"
      date={new Date(2026, 10, 22)}
      view="week"
      events={[]}
      views={["month", "week"]}
      onNavigate={onNavigate}
      onView={onView}
    />,
  );
  await expect
    .element(screen.getByRole("button", { name: "Week", exact: true }))
    .toHaveAttribute("aria-pressed", "true");
  await screen.unmount();
});

test("a week in a phone-wide container keeps readable days, scrolls sideways and opens at today", async () => {
  const today = new Date();
  const screen = await render(
    <div data-testid="phone" style={{ width: 358 }}>
      <EventCalendar
        label="Phone calendar"
        events={[{ title: "Design review", start: today, end: today }]}
        defaultDate={today}
        defaultView="week"
        views={["month", "week", "day"]}
        messages={{ previous: "Précédent", today: "Aujourd’hui", next: "Suivant" }}
      />
    </div>,
  );
  const phone = screen.getByTestId("phone").element();
  const days = phone.querySelector<HTMLElement>(".rbc-time-content")!;
  const header = phone.querySelector<HTMLElement>(".rbc-time-header")!;
  const slots = [...days.querySelectorAll(":scope > .rbc-day-slot")];
  const headings = [...header.querySelectorAll(".rbc-time-header-cell > .rbc-header")];
  expect(slots).toHaveLength(7);
  expect(headings).toHaveLength(7);
  for (const slot of slots) expect(slot.getBoundingClientRect().width).toBeGreaterThanOrEqual(79);
  for (const heading of headings) expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
  const hours = days.querySelector(".rbc-time-gutter")!;
  const todaySlot = days.querySelector(".rbc-day-slot.rbc-today")!.getBoundingClientRect();
  expect(todaySlot.left).toBeGreaterThanOrEqual(hours.getBoundingClientRect().right - 2);
  expect(todaySlot.right).toBeLessThanOrEqual(days.getBoundingClientRect().right + 1);

  // The headings follow the days, and the hours stay in view.
  days.scrollLeft = 160;
  await expect.poll(() => header.scrollLeft).toBe(days.scrollLeft);
  for (const [index, slot] of slots.entries())
    expect(Math.abs(slot.getBoundingClientRect().left - headings[index]!.getBoundingClientRect().left)).toBeLessThan(2);
  expect(hours.getBoundingClientRect().left).toBeCloseTo(days.getBoundingClientRect().left, 0);

  const frame = screen.getByRole("region", { name: "Phone calendar" }).element().getBoundingClientRect();
  for (const name of ["Précédent", "Aujourd’hui", "Suivant"])
    expect(screen.getByRole("button", { name }).element().getBoundingClientRect().right).toBeLessThan(frame.right);
});
