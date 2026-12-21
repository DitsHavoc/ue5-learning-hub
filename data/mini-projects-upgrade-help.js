/* Novice UE5.8 help for Mini-Project upgrades, loaded before app.js. */
window.UE5_MINI_UPGRADE_HELP = {
  "variable": {
    "title": "Create a Blueprint variable",
    "body": "Open the Blueprint named in the task. In My Blueprint → Variables, click + and rename NewVar. Choose the type in Details and click Compile. You can now set Default Value. Compile again and save."
  },
  "get-set": {
    "title": "Read (Get) and change (Set) a variable",
    "body": "Drag the variable from My Blueprint into the graph. Choose Get to read the value or Set to change it. On Set, connect your new value to the coloured pin. Join the white execution pins too, or the value won’t change."
  },
  "function": {
    "title": "Create or call a Function",
    "body": "Open the Blueprint that will use the function. Under My Blueprint → Functions, click + and give it the name in the task. Connect the purple Entry node to your first action with a white wire. Compile. To run it from another graph in this Blueprint, drag the function into that graph and choose Call."
  },
  "function-input": {
    "title": "Give a Function an input",
    "body": "Select the purple Entry node in the function. Click Details → Inputs → +, name the input and choose its type. Compile and look at the call node. You should see a new pin where you can pass in a value."
  },
  "function-output": {
    "title": "Make a Function return a value",
    "body": "Select the function in My Blueprint and click Details → Outputs → +. Name the output, choose its type and compile. Connect the result of your calculation to the coloured pin on the Return Node. The calling graph can now use the result."
  },
  "custom-event": {
    "title": "Create and call a Custom Event",
    "body": "Right-click an empty space in the Event Graph and choose Add Custom Event. Name the red node and connect its white output to the first action. To run it elsewhere, search for its name and choose Call. You only need one red event. Keep delays and timer callbacks in the Event Graph."
  },
  "exec": {
    "title": "Connect Blueprint pins correctly",
    "body": "Follow the white wires to see which node runs next. Coloured pins carry values. A Branch needs a white execution wire and a Boolean value on its red Condition pin. A maths node can give you a result without any white wires."
  },
  "branch": {
    "title": "Choose between two actions with Branch",
    "body": "Right-click in the graph and search for Branch. Connect the white execution input. Drag in the variable as Get and compare it with the value you need. Connect the red Boolean result to Condition. Choose what happens next by wiring True and False."
  },
  "math": {
    "title": "Build a calculation with nodes",
    "body": "For Score + 1, drag Score into the graph as Get. Drag from its coloured pin, search for + and type 1 in the other input. Connect the result to Set Score. For (Index-2)*150, subtract 2 first, then multiply that result by 150."
  },
  "actor": {
    "title": "Create an Actor Blueprint asset",
    "body": "Open the Content Drawer (Ctrl+Space), navigate to the folder in Go to, right-click empty space → Blueprint Class → Actor. Rename the asset exactly (e.g. BP_RisingBlock) and double-click to edit. Use Components → + Add to create meshes or collision boxes. This name is an asset/class, not a variable."
  },
  "component": {
    "title": "Create and rename a Component",
    "body": "Open the Actor Blueprint, select Components → + Add, search Static Mesh or Box Collision and select it. In the Components tree rename the new component (F2 or right-click → Rename). Select it to configure Details such as Collision, Static Mesh and Transform. A component belongs to an Actor Blueprint; it is not automatically a variable you need to add again."
  },
  "spawn": {
    "title": "Find and connect Spawn Actor",
    "body": "In a Blueprint Event Graph or Function right-click → Spawn Actor From Class. Select the Class (the BP_ asset) from its purple Class pin; connect a Make Transform result to Spawn Transform. Connect the white loop body/event output to Spawn Actor's white input. On Spawn Actor expand the arrow for Collision Handling Override if needed. If a new spawn input is missing, Compile the spawned Actor Blueprint after ticking Expose on Spawn for that variable."
  },
  "cast": {
    "title": "Get another Blueprint and Cast",
    "body": "Right-click → Get Game Mode or Get Player Controller, or drag from a saved Actor reference. Drag from its blue Return Value → search Cast To [the correct BP_ class]. Connect blue Return Value to Cast's Object pin and a white execution wire to Cast's left input. Continue from Cast Succeeded (white). Drag from As [class] blue pin to read its variables or call functions. Cast Failed means the wrong Blueprint is active or the object was not found."
  },
  "timer": {
    "title": "Connect Set Timer by Event",
    "body": "Add Set Timer by Event to the Event Graph. Connect the white wire from the event that starts the timer. Enter Time in seconds and tick Looping if it should repeat. Drag from the red Event pin and choose Create Event to select the callback. Save Return Value as a Timer Handle if you need to stop it. Starting the timer inside its own callback can reset it."
  },
  "widget": {
    "title": "Create a UI Widget and its named controls",
    "body": "Right-click in the Content Drawer and choose User Interface → Widget Blueprint → User Widget. Name the asset and open Designer. Drag a Text or Button from the Palette into the Hierarchy. Press F2 to rename it. Tick Is Variable and compile so you can use it in the Graph. A Text widget displays a value, such as the score."
  },
  "binding": {
    "title": "Connect a widget text binding",
    "body": "In the Widget Designer select the named Text widget → Details → Content → Text → Bind → Create Binding. In the created Function, Entry white → Cast to the owning GameMode/Controller → Return white. Get the numeric variable from the Cast's As pin, use Format Text with a {Value} placeholder and connect the Text output to Return Value. Compile the Widget, then Play to check the displayed number."
  },
  "input": {
    "title": "Create an Enhanced Input action and map a key",
    "body": "In Content Drawer → right-click → Input → Input Action; name IA_... and set Value Type to Digital (Boolean) for a press. Open the existing Input Mapping Context (IMC_... or BowlingInputs) and add a mapping for that action to the specified key. In the PlayerController Event Graph right-click → search IA_... Event, connect its Started white pin to the action. If using a new mapping context, add it to the Enhanced Input Local Player Subsystem during BeginPlay; without that the key event will not fire."
  },
  "debug": {
    "title": "Use Print String to find the broken link",
    "body": "Add Print String to the white wire after the node you want to check. Type a message such as CLICK. Compile and press Play. If the message appears, check the next node. If it doesn’t, follow the wire back towards the event. Remove Print String when you’ve found the problem."
  },
  "array": {
    "title": "Create an Array and read/remove items",
    "body": "Create a variable, choose its type and select Array from the container menu beside it. Compile. Get reads an item by index. The first index is 0. To pick at random, check Length is above 0, then use Random Integer in Range from 0 to Length - 1. Save the value before Remove Index. Add Unique skips duplicates."
  },
  "local": {
    "title": "Create a local variable inside a Function",
    "body": "Open the named Function and find My Blueprint → Local Variables → +. Rename the local variable and choose its type; Compile. Local variables only exist while this Function runs (e.g. PickIndex). They are different from Blueprint-wide Variables such as Score and do not appear in other functions' graphs."
  },
  "trace": {
    "title": "Build a mouse-aimed line trace",
    "body": "The Controller's Fire Input Action Started runs Convert Mouse Location To World Space. Branch on its success, use World Location as Start and World Location + (World Direction * 5000) as End. Feed those vectors into Line Trace By Channel (Visibility); enable Draw Debug For Duration for testing. Branch on its Return Value, Break Hit Result → Hit Actor, Cast to the target Blueprint and run the target's hit event. This is a raycast, not ActorOnClicked."
  },
  "material": {
    "title": "Create and assign a material",
    "body": "In the Content Drawer right-click → Material, give it an M_ name and open it. For a beginner version change Base Color with a Constant3Vector (or pick a simple starter Material), then Save. Open the Actor Blueprint, select its Static Mesh component, and choose that Material in Details → Materials → Element 0. The Material is an asset, not a variable."
  },
  "replay": {
    "title": "Restart the map without resetting every variable",
    "body": "In the PlayerController or Widget's button/key event add Get Current Level Name (tick Remove Prefix String) and Open Level (by Name). Connect the returned level name into Open Level → Level Name, and connect white execution from the pressed event into Open Level. Save the level before testing. Reloading the map creates fresh GameMode variables and actors."
  },
  "playtest": {
    "title": "Test one change at a time",
    "body": "Compile, save and press Play. Try the check in the task. If it fails, stop and add Print String after the last node you changed. Run the test again to see if that node runs. Put any temporary test values back before saving."
  },
  "level": {
    "title": "Place and adjust a level Actor",
    "body": "Open the named level from Content Drawer. In the Place Actors panel drag the Actor/Camera into the viewport, then select it in World Outliner. Press W for Move, E for Rotate or R for Scale; for exact positions select Details → Transform and type X, Y, Z. To inspect a Camera Actor, select it and check its camera preview, or right-click → Pilot. Save the level (Ctrl+S), not just the Blueprint."
  },
  "ui-pass": {
    "title": "Stop a HUD blocking world clicks",
    "body": "Open the Widget Blueprint → Designer, select the root Canvas Panel in Hierarchy, then Details → Behavior → Visibility. For display-only HUD choose Not Hit-Testable (Self & All Children), so nothing inside captures mouse clicks. If a Replay Button must be clicked, instead use Not Hit-Testable (Self Only) on the root and set only the non-button decorative elements to Not Hit-Testable (Self & All Children). Compile and test the actual click in Play."
  },
  "physics": {
    "title": "Find the mesh physics settings",
    "body": "Open the Actor Blueprint → Viewport; select the existing Static Mesh component in Components (often named Model). In Details search Simulate Physics, Collision Enabled and Physics → Linear/Angular Velocity. A reset uses a white execution chain of Set Simulate Physics(false) → Set Actor Transform → Set Simulate Physics(true) → clear velocities. Do not create a second mesh when the tutorial already has a Model component."
  },
  "art": {
    "title": "Make and import one simple original asset",
    "body": "Choose one useful improvement first: a UI icon, simple mesh, texture or material. Save the editable source file (PSD/MAX) separately. Export PNG with transparency for UI, or FBX for a simple mesh. In Unreal Content Drawer open the game's folder → Import, select the exported file, and Compile/Save the referencing Blueprint. Check it in Play before adding more decoration. This is an asset, not a Blueprint Variable."
  },
  "backup": {
    "title": "Make a safe working backup",
    "body": "Stop Play and close Unreal Editor before copying the project folder. Keep the working original safe, then reopen the copy in Unreal and confirm its main level still plays. Avoid editing the same .uproject on two computers or directly inside a Teams-sync folder. Only change the copied project while following upgrades."
  },
  "refresh": {
    "title": "Update the existing UI after a game change",
    "body": "Open the existing Widget Blueprint, and find the one RefreshShop / RefreshHUD function already created earlier. To call it after another action, connect the action's white execution output to Call RefreshShop on the saved widget reference (or Self when inside the Widget). Do not duplicate the ClickerButton OnClicked handler or create a second UI widget. Check the display immediately after buying/clicking, and again after restarting the level."
  },
  "event-input": {
    "title": "Add an input to a Custom Event",
    "body": "Select the red Custom Event in the Event Graph and choose Details → Inputs → +. Give the input its name and type, then compile. For example, add Strength as a Float on Bowl. You’ll see a Strength pin when you call Bowl."
  }
};
