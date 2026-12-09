// Each step references an actual hotspot. Entry steps may move to an interior view.
export const tasks = {
  living: [
    [2, "Find the window."],
    [3, "Close the curtains."],
    [1, "Turn on the floor lamp."],
    [6, "Pick up the remote."],
    [5, "Leave it on the coffee table."],
  ],
  kitchen: [
    [7, "Open the second drawer.", "drawer"],
    [0, "Take out a teaspoon."],
    [4, "Put it next to the coffee mug."],
  ],
  bath: [
    [7, "Find your toothbrush."],
    [1, "Rinse it at the sink."],
    [3, "Find a clean towel."],
  ],
  bedroom: [
    [3, "Open the wardrobe.", "wardrobe"],
    [1, "Pick a shirt."],
    [2, "Get a pair of pants."],
  ],
  office: [
    [0, "Check the monitor."],
    [1, "Test the keyboard."],
    [2, "Try the mouse."],
    [5, "Find the printer."],
  ],
  school: [
    [3, "Open the backpack.", "schoolbag"],
    [0, "Take out a pencil."],
    [1, "Find your book."],
  ],
  lift: [
    [4, "Hold the door for a passenger."],
    [3, "Select a floor."],
    [1, "Check the floor indicator."],
  ],
  fridge: [
    [0, "Take the milk out of the fridge."],
    [1, "Find the eggs."],
    [2, "Get the cheese."],
  ],
  storage: [
    [1, "Open the toolbox.", "toolbox"],
    [0, "Find a wrench."],
    [1, "Pick up the bolt."],
  ],
};
export function stepsFor(room) {
  let current = room.id;
  const steps =
    tasks[room.id] ||
    [0, 3, 1, 4].map((i, j) => [
      i,
      ["First, find", "Next, point to", "Now locate", "Finally, select"][j] +
        " " +
        room.items[i].words[0] +
        ".",
    ]);
  return steps.map(([index, line, to]) => {
    const step = { room: current, index, line };
    if (to) current = to;
    return step;
  });
}
