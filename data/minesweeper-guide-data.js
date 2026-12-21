/* Keep each task’s visible actions with its checks, help and Blueprint notes. */
window.UE5_MINESWEEPER_GUIDE = {
  "id": "minesweeper",
  "title": "Build Minesweeper in Unreal Engine 5.8",
  "subtitle": "Build a puzzle game with Blueprints. You’ll make one square, use it 36 times and work out which squares to reveal when the player clicks.",
  "independent": true,
  "prerequisites": "Use Unreal Engine 5.8. You can start here without doing the other mini-projects. You won’t need C++, Starter Content or any downloads.",
  "rules": [
    "The board has six rows of six squares. Six squares hide mines and the other 30 are safe.",
    "Left-click to reveal a square. Right-click to add or remove a flag. On a trackpad, switch to Flag Mode to place flags with a left-click.",
    "The game places the mines when you reveal your first square. That square is always safe.",
    "A number tells you how many neighbouring squares contain mines. Count diagonals too. A blank square opens up the safe area around it.",
    "Open all 30 safe squares to win. Flags help you keep track. If you uncover a mine, you lose.",
    "The clock counts seconds from your first reveal until you win or lose. New Game resets the board and the clock."
  ],
  "stages": [
    {
      "id": "setup",
      "title": "Create the board and cell widgets",
      "tier": "Essential",
      "outcome": "Press Play to see the title, counters and New Game button. The grid will be empty until Stage 2.",
      "beforeStart": "You’ll need two widgets. WBP_MineBoard runs the game and WBP_MineCell displays one square.",
      "steps": [
        {
          "title": "Create and save the level",
          "where": "Content Drawer → Content",
          "do": "Create folder Minesweeper. File → New Level → Basic or Empty. Save Current Level As Content/Minesweeper/L_Minesweeper. Edit → Project Settings → Maps & Modes → Game Default Map=L_Minesweeper. Save the level.",
          "why": "Saving the map and setting the startup map ensures the game opens the correct level every time.",
          "check": "In Maps & Modes, Game Default Map should read L_Minesweeper.",
          "helpTopics": [
            "level"
          ],
          "actions": [
            "In Unreal Engine 5.8, start Games → Blank → Blueprint → Desktop and name the project MinesweeperStudy.",
            "Open the Content Drawer and create a folder called Minesweeper.",
            "Choose File → New Level → Basic (or Empty).",
            "Choose File → Save Current Level As and save it as Content/Minesweeper/L_Minesweeper.",
            "Open Edit → Project Settings → Maps & Modes.",
            "Set Game Default Map to L_Minesweeper.",
            "Save the level."
          ]
        },
        {
          "title": "Create WBP_MineBoard",
          "where": "Content/Minesweeper → right-click",
          "do": "Choose User Interface → Widget Blueprint → User Widget, name WBP_MineBoard. Open Designer. Keep a root Canvas Panel and add a Vertical Box; centre it using its Canvas Slot Alignment 0.5,0.5 and centre anchors. This Widget owns the full game.",
          "why": "The Board owns the game and on-screen layout; the Cell widget is a reusable single-square building block.",
          "check": "In the Designer, check that the Vertical Box sits inside the Canvas Panel and is centred.",
          "helpTopics": [
            "widget"
          ],
          "actions": [
            "Open Content/Minesweeper in the Content Drawer.",
            "Right-click empty space → User Interface → Widget Blueprint → User Widget.",
            "Name the asset WBP_MineBoard and double-click it.",
            "Open Designer. If the Hierarchy is empty, drag a Canvas Panel from the Palette to the top of the Hierarchy.",
            "Drag a Vertical Box from Palette into Canvas Panel.",
            "Select the Vertical Box → Details → Slot (Canvas Panel Slot). Set Anchors to centre and Alignment X=0.5, Y=0.5.",
            "Leave WBP_MineBoard open. You’ll add the controls to this Vertical Box next."
          ]
        },
        {
          "title": "Name the five board controls",
          "where": "WBP_MineBoard → Designer",
          "do": "Inside the Vertical Box add Text 'MINESWEEPER'; a Horizontal Box containing Text named FlagsText ('Flags: 0 / 6'), Text named TimeText ('Time: 0'), Button RestartButton ('New Game'); Uniform Grid Panel named MineGrid; Text StatusText ('Left click to reveal'). Tick Is Variable on FlagsText, TimeText, RestartButton, MineGrid and StatusText. Compile.",
          "why": "Using exact named UI controls lets later Blueprint functions find the correct labels, grid and button.",
          "check": "Find FlagsText, TimeText, RestartButton, MineGrid and StatusText in the Hierarchy. Select MineGrid and check its type is Uniform Grid Panel.",
          "helpTopics": [
            "widget"
          ],
          "actions": [
            "Open WBP_MineBoard → Designer and select the Vertical Box.",
            "Drag in a Text widget and change its Text value to MINESWEEPER.",
            "Add a Horizontal Box below the title. Inside it add Text widgets named FlagsText and TimeText. Set their displayed text to Flags: 0 / 6 and Time: 0.",
            "Still in the Horizontal Box add a Button named RestartButton, with a child Text reading New Game.",
            "Add a Uniform Grid Panel named MineGrid below the Horizontal Box.",
            "Add a Text widget named StatusText below MineGrid and set it to Left click to reveal.",
            "Select FlagsText, TimeText, RestartButton, MineGrid and StatusText one at a time. Tick Is Variable for each in Details.",
            "Compile and save. Ticking Is Variable lets you use these controls in the graph without creating extra variables."
          ]
        },
        {
          "title": "Make one square in WBP_MineCell",
          "where": "Content/Minesweeper → right-click",
          "do": "Create User Widget WBP_MineCell. In Designer add a Size Box root with Width Override 54 and Height Override 54. Place Border named CellBorder inside; add Text named CellText inside Border and centre it. Set CellText temporary text '?' and tick Is Variable on CellText and CellBorder. Keep Border Visibility=Visible so mouse hits can reach it. Compile.",
          "why": "One reusable cell design is easier to maintain than 36 separate buttons; keeping it hit-testable allows mouse input.",
          "check": "You have one square 54×54 cell asset, with a Border and Text ready to change.",
          "helpTopics": [
            "widget"
          ],
          "actions": [
            "In Content/Minesweeper right-click → User Interface → Widget Blueprint → User Widget. Name it WBP_MineCell.",
            "Double-click WBP_MineCell and go to Designer.",
            "Add a Size Box as its root. Under Details set Width Override=54 and Height Override=54.",
            "Place a Border inside Size Box, rename Border to CellBorder and leave Visibility=Visible.",
            "Put a Text widget inside CellBorder. Rename it CellText and centre the text horizontally and vertically.",
            "Set the temporary CellText value to ?.",
            "Tick Is Variable on CellBorder and CellText, then Compile and Save."
          ]
        },
        {
          "title": "Give each square its index and board reference",
          "where": "WBP_MineCell → Graph → My Blueprint → Variables +",
          "do": "Create CellIndex (Integer default 0) and BoardRef (WBP_MineBoard Object Reference). Tick Instance Editable and Expose on Spawn for BOTH; Compile. BoardRef is a blue Widget reference to the existing WBP_MineBoard, not a new board instance.",
          "why": "Expose on Spawn makes the correct index and owning board available to each newly created cell.",
          "check": "In WBP_MineCell, check that CellIndex and BoardRef both have Expose on Spawn ticked. You’ll connect these pins in Stage 2.",
          "helpTopics": [
            "variable"
          ],
          "actions": [
            "Open WBP_MineCell → Graph → My Blueprint. Click + Variable.",
            "Rename the variable CellIndex. In Details set type Integer and default 0.",
            "Tick Instance Editable and Expose on Spawn on CellIndex.",
            "Click + Variable again. Name it BoardRef and set type WBP_MineBoard Object Reference (the existing Widget Blueprint).",
            "Tick Instance Editable and Expose on Spawn on BoardRef too.",
            "Compile and save WBP_MineCell. BoardRef will point to the board you made earlier."
          ]
        },
        {
          "title": "Add the CellPressed event to the board",
          "where": "WBP_MineBoard → Event Graph",
          "do": "Right-click empty space → Add Custom Event, name CellPressed. Select the red node → Details → Inputs → + twice: PressedIndex (Integer) and WantsFlag (Boolean). For now link its white exec to Print String 'CLICK RECEIVED'. Compile. These are Event INPUT PINS, not Variables.",
          "why": "A single named Custom Event is the communication point from a clicked Cell to the Board; the input pins carry data.",
          "check": "Select the red CellPressed event. You should see PressedIndex and WantsFlag on the node and a white wire leading to Print String.",
          "helpTopics": [
            "custom-event"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph. Right-click blank graph space and choose Add Custom Event.",
            "Rename the red event node CellPressed.",
            "Select CellPressed. In Details → Inputs click +, name the first pin PressedIndex and set its type Integer.",
            "Click + again, name the second pin WantsFlag and set its type Boolean.",
            "Drag from the white execution pin on CellPressed and choose Print String. Set In String to CLICK RECEIVED.",
            "Compile. You’ve added two inputs to CellPressed. You can read their values straight from the event."
          ]
        },
        {
          "title": "Show the board when you press Play",
          "where": "L_Minesweeper → toolbar Blueprints → Open Level Blueprint",
          "do": "Event BeginPlay → Create Widget(Class=WBP_MineBoard, Owning Player=Get Player Controller 0) → Add to Viewport(Create Widget Return Value). Next on that Player Controller call Set Show Mouse Cursor(true) → Set Input Mode UI Only, supplying the same board as In Widget to Focus. Connect white execution in that order. Compile Level Blueprint and Save Level.",
          "why": "The Level Blueprint only creates the game screen; all actual Minesweeper rules will live in the Board widget.",
          "check": "Press Play. Look for the title, the mouse pointer and New Game. The empty space below the counters is where the grid will go.",
          "helpTopics": [
            "widget",
            "exec"
          ],
          "actions": [
            "Open your L_Minesweeper level. Toolbar → Blueprints → Open Level Blueprint.",
            "Drag from the white execution pin on Event BeginPlay and search for Create Widget. Set Class to WBP_MineBoard. Connect Get Player Controller (0) to Owning Player.",
            "Drag from Return Value on Create Widget and choose Add to Viewport. Join the two nodes with a white execution wire.",
            "From Get Player Controller drag → Set Show Mouse Cursor and tick true.",
            "From that Player Controller drag → Set Input Mode UI Only. Connect Create Widget Return Value to In Widget to Focus.",
            "Connect the white execution in this order: BeginPlay → Create Widget → Add to Viewport → Set Show Mouse Cursor → Set Input Mode UI Only.",
            "Compile the Level Blueprint and save L_Minesweeper."
          ]
        },
        {
          "title": "Test the empty board",
          "where": "L_Minesweeper → Play",
          "do": "Press Play, not Simulate. Confirm title, time, flags, restart and status are visible and centred. If blank, check Game Default Map and Level Blueprint's WHITE Create Widget → Add to Viewport wires. Stop Play and Save the two Widgets.",
          "why": "A visible blank screen is the first checkpoint: do not build mines before confirming the Widget displays.",
          "check": "A stable empty board appears every run with no Blueprint errors.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Click Play (not Simulate) with L_Minesweeper open.",
            "Look for MINESWEEPER, Flags: 0 / 6, Time: 0, New Game and the status text.",
            "Confirm the mouse cursor is visible and there is no second board.",
            "The grid should be empty for now; 36 cells are created in Stage 2.",
            "Stop Play and Save All. If the screen is blank, revisit the Level Blueprint's white pins and Game Default Map."
          ]
        }
      ],
      "names": [
        {
          "name": "L_Minesweeper",
          "kind": "Level asset",
          "owner": "Content/Minesweeper",
          "at": 1
        },
        {
          "name": "WBP_MineBoard",
          "kind": "Widget Blueprint asset",
          "owner": "Content/Minesweeper",
          "at": 2
        },
        {
          "name": "FlagsText",
          "kind": "Text widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 3
        },
        {
          "name": "TimeText",
          "kind": "Text widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 3
        },
        {
          "name": "RestartButton",
          "kind": "Button widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 3
        },
        {
          "name": "MineGrid",
          "kind": "Uniform Grid Panel widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 3
        },
        {
          "name": "StatusText",
          "kind": "Text widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 3
        },
        {
          "name": "WBP_MineCell",
          "kind": "Widget Blueprint asset",
          "owner": "Content/Minesweeper",
          "at": 4
        },
        {
          "name": "CellBorder",
          "kind": "Border widget (Is Variable)",
          "owner": "WBP_MineCell",
          "at": 4
        },
        {
          "name": "CellText",
          "kind": "Text widget (Is Variable)",
          "owner": "WBP_MineCell",
          "at": 4
        },
        {
          "name": "CellIndex",
          "kind": "Variable",
          "owner": "WBP_MineCell",
          "at": 5,
          "type": "Integer • Expose on Spawn"
        },
        {
          "name": "BoardRef",
          "kind": "Variable",
          "owner": "WBP_MineCell",
          "at": 5,
          "type": "WBP_MineBoard Object Reference • Expose on Spawn"
        },
        {
          "name": "CellPressed",
          "kind": "Custom Event",
          "owner": "WBP_MineBoard",
          "at": 6
        },
        {
          "name": "PressedIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "CellPressed Custom Event",
          "at": 6,
          "type": "Integer"
        },
        {
          "name": "WantsFlag",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "CellPressed Custom Event",
          "at": 6,
          "type": "Boolean"
        }
      ],
      "check": "Press Play twice, stopping between runs. Each time you should see one board, the cursor and no Blueprint errors.",
      "fix": "If the screen is blank, check that L_Minesweeper is the Game Default Map. In the Level Blueprint, check that Create Widget uses WBP_MineBoard and passes its Return Value to Add to Viewport.",
      "commonMistake": "Can’t choose WBP_MineBoard as the type for BoardRef? Compile WBP_MineBoard first, then go back to WBP_MineCell.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "grid",
      "title": "Build the grid and test both mouse buttons",
      "tier": "Essential",
      "outcome": "Your board will show 36 squares. Click a square to see its index, the number the board uses to find it.",
      "beforeStart": "Press Play and check you can see the empty board from Stage 1. Then stop Play.",
      "steps": [
        {
          "title": "Create the Cells array in WBP_MineBoard",
          "where": "WBP_MineBoard → My Blueprint → Variables +",
          "do": "Add Cells. Type WBP_MineCell Object Reference; click the container icon to change Single to Array. Compile. This Array holds 36 cell Widget REFERENCES. It is not the MineGrid panel.",
          "why": "Storing created Cell Widget references lets the Board change or query any square by integer index.",
          "check": "Cells is one WBP_MineCell Object Reference Array on the board.",
          "helpTopics": [
            "array",
            "variable"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph → My Blueprint. Click + Variable.",
            "Name it Cells. In Variable Type search WBP_MineCell and choose Object Reference.",
            "Click the container icon beside the type and choose Array (the small square-grid icon).",
            "Compile. Cells is an array of cell-widget references; MineGrid is the Uniform Grid Panel already in Designer."
          ]
        },
        {
          "title": "Create the NewGame event",
          "where": "WBP_MineBoard → Event Graph",
          "do": "Right-click → Add Custom Event NewGame. Connect NewGame white exec → Clear Children(Target=MineGrid) → Clear(Array Cells) → For Loop First Index=0 Last Index=35. A loop index starts at zero, so this makes 36 iterations. Do NOT duplicate the Custom Event.",
          "why": "Clearing and rebuilding one grid prevents old cells from remaining after the New Game button is used.",
          "check": "Check the loop runs from 0 to 35. You’ll add the node that creates each square in Task 4.",
          "helpTopics": [
            "custom-event",
            "exec"
          ],
          "actions": [
            "Still in WBP_MineBoard Event Graph, right-click → Add Custom Event. Name the red event NewGame.",
            "Drag MineGrid from My Blueprint into the graph as Get. Drag from it → Clear Children.",
            "Drag Cells as Get and from it create the Clear (Array) node.",
            "From empty graph space create a For Loop node. Set First Index=0 and Last Index=35.",
            "Join the white pins in order. NewGame → Clear Children → Clear (Cells) → For Loop.",
            "Do not add a new level or a second board. This loop will build all 36 cells."
          ]
        },
        {
          "title": "Find the row and column from the index",
          "where": "WBP_MineBoard → NewGame For Loop",
          "do": "From green Loop Index use Integer Division by 6 to calculate Row, and Integer % Integer by 6 to calculate Column. THESE ARE NODE RESULTS, NOT Variables you must create. Index 0 gives (Row0,Col0); 7 gives (Row1,Col1); 35 gives (Row5,Col5).",
          "why": "Integer division gives the row and modulus gives the column, so one loop builds a 2D board.",
          "check": "Index 7 gives row 1, column 1. Index 35 gives row 5, column 5. Both rows and columns start at 0.",
          "helpTopics": [
            "math"
          ],
          "actions": [
            "Find the For Loop created in NewGame. Its green Index pin tells you which cell is being built.",
            "Drag from Index and search integer Divide. Set the other input to 6. The result is the row.",
            "Drag from Index again and search integer Modulo (%). Set the other input to 6. The result is the column.",
            "Do not create Row or Column Variables. Use these two green result pins in the next task.",
            "Example: Index=7 gives row 1 and column 1."
          ]
        },
        {
          "title": "Create one cell each time the loop runs",
          "where": "NewGame → For Loop Body",
          "do": "From white Loop Body add Create Widget(Class=WBP_MineCell, Owning Player=Get Owning Player), plug CellIndex=Loop Index, BoardRef=Self. Connect its white output to Add(Array Cells, Item=Create Widget Return Value) → Add Child to Uniform Grid(Target=MineGrid,Content=Create Widget Return Value,In Row=Index DIV 6,In Column=Index MOD 6). Use one Create Widget node INSIDE the loop, not 36 copies.",
          "why": "Each loop iteration creates one independent Cell, stores it, and places it in its matching grid slot.",
          "check": "Follow the white wire from Loop Body. It should run Create Widget, Add and Add Child to Uniform Grid in that order. You’ll run the loop in the next task.",
          "helpTopics": [
            "widget",
            "array",
            "exec"
          ],
          "actions": [
            "In NewGame, drag from the white Loop Body pin on the For Loop. Add Create Widget and set Class to WBP_MineCell.",
            "Connect Get Owning Player to Owning Player. Connect Loop Index to CellIndex. Connect Self to BoardRef.",
            "Drag from Cells (Get) → Add (Array). Connect Create Widget Return Value to Add Item.",
            "Drag MineGrid (Get) → Add Child to Uniform Grid. Connect the same Create Widget Return Value to Content.",
            "Connect Index DIV 6 to In Row and Index MOD 6 to In Column.",
            "Join the white pins in order. Loop Body → Create Widget → Add (Array) → Add Child to Uniform Grid.",
            "Compile. It is one Create Widget node run 36 times, not 36 separate nodes."
          ]
        },
        {
          "title": "Call NewGame when the board appears",
          "where": "WBP_MineBoard → Event Graph",
          "do": "From Event Construct (the built-in event) wire white execution to CALL NewGame. Search 'Call NewGame' to avoid accidentally making another red event definition. Compile Board and Play.",
          "why": "Event Construct triggers the initial setup automatically when the Level creates the Board.",
          "check": "36 '?' squares appear in a 6×6 square without overlapping.",
          "helpTopics": [
            "custom-event",
            "playtest"
          ],
          "actions": [
            "In WBP_MineBoard Event Graph, right-click and add Event Construct (the built-in red Widget event).",
            "Drag from Event Construct white pin and search Call NewGame (the call is a blue node).",
            "Connect Event Construct → Call NewGame with the white execution wire.",
            "Compile, Save, press Play. You should see a 6×6 grid of 36 '?' cell widgets.",
            "If the grid is empty, check the NewGame call and the Loop Body white wire."
          ]
        },
        {
          "title": "Handle a left-click in WBP_MineCell",
          "where": "WBP_MineCell → Graph → Overrides → OnMouseButtonDown",
          "do": "From MouseEvent use Get Effecting Button → Equal (Key) Left Mouse Button → Branch. On True, use BoardRef (Get) and CALL CellPressed(PressedIndex=CellIndex,WantsFlag=false). Return a Handled Event Reply. On False temporarily return Unhandled. Use the Widget OVERRIDE, not a Button OnClicked.",
          "why": "Handling a left mouse press directly in the Cell keeps click positions accurate without extra Controller raycasts.",
          "check": "Left-clicking any tile prints CLICK RECEIVED from the board.",
          "helpTopics": [
            "input",
            "branch"
          ],
          "actions": [
            "Open WBP_MineCell → Graph. In My Blueprint choose Overrides → OnMouseButtonDown; Unreal makes an override with MyGeometry and MouseEvent pins.",
            "Drag from MouseEvent and create Get Effecting Button.",
            "Drag from the returned Key → Equal (Key), set other Key=Left Mouse Button.",
            "Drag from the white execution pin on OnMouseButtonDown and add a Branch. Connect Equal (Key) to Condition.",
            "From Branch True drag the BoardRef blue variable → Call CellPressed. Set PressedIndex from CellIndex and WantsFlag=false.",
            "Connect the white output of that call to the function Return Node and set Return Value to Handled (Event Reply).",
            "For now, connect Branch False to a Return Node with Return Value=Unhandled.",
            "Compile and Play. Left-click a tile: the Board should print CLICK RECEIVED."
          ]
        },
        {
          "title": "Add right-click to OnMouseButtonDown",
          "where": "WBP_MineCell → OnMouseButtonDown",
          "do": "From the left-key Branch False, add Branch(Get Effecting Button==Right Mouse Button). On True call BoardRef.CellPressed(PressedIndex=CellIndex,WantsFlag=true), then Return Handled. Otherwise Return Unhandled. Do not add a second override. CellBorder remains Visible and hit-testable.",
          "why": "The same override can distinguish right-click from left-click and notify the Board using a Boolean input.",
          "check": "Right-clicking a square also prints CLICK RECEIVED.",
          "helpTopics": [
            "input",
            "branch"
          ],
          "actions": [
            "Stay in WBP_MineCell → OnMouseButtonDown override.",
            "Disconnect Branch False from its temporary Unhandled return. From Branch False create a second Branch.",
            "From MouseEvent → Get Effecting Button → Equal (Key) Right Mouse Button. Connect this Boolean to second Branch Condition.",
            "From second Branch True call BoardRef.CellPressed with PressedIndex=CellIndex and WantsFlag=true.",
            "Connect this call's white output to a Handled Return Node.",
            "Connect second Branch False to Unhandled Return. Keep the left mouse path unchanged.",
            "Compile. Both mouse buttons should reach the same Board event."
          ]
        },
        {
          "title": "Check the index and mouse button",
          "where": "WBP_MineBoard → CellPressed red event",
          "do": "Replace the old Print String input with Format Text 'Index {Index} / Flag {Flag}', passing PressedIndex and WantsFlag, then To String → Print String. Play: left-click top-left should print Index 0, top-right 5, bottom-right 35; right-click the same cell shows Flag true.",
          "why": "Printing the index first isolates UI input problems from the mine logic that follows.",
          "check": "The top row runs from 0 to 5. The bottom row runs from 30 to 35. Flag should change when you switch mouse buttons.",
          "helpTopics": [
            "debug",
            "playtest"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph and find red CellPressed.",
            "Locate its temporary Print String CLICK RECEIVED.",
            "Drag from empty graph space → Format Text. Enter Index {Index} / Flag {Flag} in the Format field.",
            "Connect event input PressedIndex to Format Text Index. Connect WantsFlag to Flag (convert Boolean to Text if the pin needs it).",
            "Convert Format Text output to String if required. Connect to Print String In String.",
            "Compile and Play. Left-click top left → Index 0. Top right → 5. Bottom right → 35. Right-click should show Flag true.",
            "Save. The temporary print is removed in Stage 3."
          ]
        }
      ],
      "names": [
        {
          "name": "Cells",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "WBP_MineCell Object Reference Array"
        },
        {
          "name": "NewGame",
          "kind": "Custom Event",
          "owner": "WBP_MineBoard",
          "at": 2
        },
        {
          "name": "Row",
          "kind": "Integer result of Loop Index DIV 6 • not a Variable",
          "owner": "NewGame For Loop",
          "at": 3
        },
        {
          "name": "Column",
          "kind": "Integer result of Loop Index MOD 6 • not a Variable",
          "owner": "NewGame For Loop",
          "at": 3
        }
      ],
      "check": "Left-click the top left, top right and bottom right squares. You should see 0, 5 and 35. Right-click the same squares and check that Flag changes to true.",
      "fix": "If no squares appear, check that Event Construct calls NewGame and Loop Body runs Create Widget. If they overlap, check In Row and In Column on Add Child to Uniform Grid.",
      "commonMistake": "If clicks do nothing, check CellBorder is Visible and Create Widget passes BoardRef. In OnMouseButtonDown, return Handled for left and right clicks and Unhandled for other buttons.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "mines",
      "title": "Keep the first square safe",
      "tier": "Essential",
      "outcome": "You’ll pick six different squares for the mines. The first square you open stays safe, even if you place flags first.",
      "beforeStart": "Check that clicking the corners prints the right indexes. You’ll use the first index you click to decide where mines can go.",
      "steps": [
        {
          "title": "Create seven variables in WBP_MineBoard",
          "where": "WBP_MineBoard → My Blueprint → Variables +",
          "do": "Create MineCount(Integer default 6), Started(Boolean false), Finished(Boolean false), Won(Boolean false), SafeOpened(Integer 0), FlagsPlaced(Integer 0), CandidateIndexes(Integer Array). Compile, then set defaults. These are BOARD Variables, not Cell variables.",
          "why": "Board-wide variables own the shared game state; the candidate array avoids selecting the same mine twice.",
          "check": "Find all seven variables in WBP_MineBoard. CandidateIndexes should have the small grid icon for an array.",
          "helpTopics": [
            "variable",
            "array"
          ],
          "actions": [
            "Open WBP_MineBoard → My Blueprint → Variables. Create MineCount (Integer, default 6).",
            "Create Started (Boolean, false), Finished (Boolean, false) and Won (Boolean, false).",
            "Create SafeOpened (Integer, 0) and FlagsPlaced (Integer, 0).",
            "Create CandidateIndexes (Integer Array: change container from Single to Array).",
            "Click Compile, select each variable and confirm the default values. Check that all seven are in WBP_MineBoard."
          ]
        },
        {
          "title": "Store the state of each square in WBP_MineCell",
          "where": "WBP_MineCell → Variables +",
          "do": "Create IsMine(Boolean false), IsOpen(Boolean false), IsFlagged(Boolean false), AdjacentMines(Integer 0). Compile. These belong to WBP_MineCell so each of the 36 instances can remember its own different state.",
          "why": "Each Cell needs its own mine, flag, revealed and clue data because neighbouring squares have different states.",
          "check": "Find IsMine, IsOpen, IsFlagged and AdjacentMines in WBP_MineCell. Each square will store its own values.",
          "helpTopics": [
            "variable"
          ],
          "actions": [
            "Open WBP_MineCell → My Blueprint → Variables.",
            "Add IsMine (Boolean, default false).",
            "Add IsOpen (Boolean, default false).",
            "Add IsFlagged (Boolean, default false).",
            "Add AdjacentMines (Integer, default 0).",
            "Compile and Save. Every new cell will keep its own four values."
          ]
        },
        {
          "title": "Reset the board when NewGame runs",
          "where": "WBP_MineBoard → NewGame event, BEFORE Clear Children",
          "do": "Insert Set Started=false → Set Finished=false → Set Won=false → Set SafeOpened=0 → Set FlagsPlaced=0 → Clear CandidateIndexes, then continue to the EXISTING Clear Children → Clear Cells → For Loop. White execution order matters.",
          "why": "Resetting state before recreating widgets ensures the next game is independent from the previous run.",
          "check": "After NewGame the six state fields have defaults. No stale mine candidates remain.",
          "helpTopics": [
            "get-set",
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph. Find red NewGame.",
            "Before its existing Clear Children node, insert Set Started=false, Set Finished=false, Set Won=false.",
            "After those insert Set SafeOpened=0 and Set FlagsPlaced=0.",
            "Drag CandidateIndexes as Get → Clear (Array).",
            "Wire the white execution from NewGame through these resets → Clear CandidateIndexes → the existing Clear Children → Clear Cells → For Loop.",
            "Do not create another NewGame event or remove the grid-building loop."
          ]
        },
        {
          "title": "Create PlaceMines and add its SafeIndex input",
          "where": "WBP_MineBoard → My Blueprint → Functions +",
          "do": "Create Function PlaceMines. Select its purple Function Entry → Details → Inputs → + → add SafeIndex (Integer). Add Clear CandidateIndexes → For Loop First=0 Last=35 from Function Entry. SafeIndex is a FUNCTION INPUT PIN; do not create a saved Board variable called SafeIndex.",
          "why": "The SafeIndex input lets mine placement exclude the first clicked tile without creating a permanent variable.",
          "check": "Find PlaceMines under Functions. Its entry node should have a green Integer pin called SafeIndex.",
          "helpTopics": [
            "function",
            "function-input"
          ],
          "actions": [
            "Open WBP_MineBoard → My Blueprint → Functions → +. Rename the function PlaceMines.",
            "Click its purple Function Entry node. Under Details → Inputs click +. Name the input SafeIndex and set type Integer.",
            "Drag CandidateIndexes as Get → Clear (Array). Connect Function Entry white execution into Clear.",
            "Create a For Loop with First Index=0 and Last Index=35. Connect Clear white output → For Loop white input.",
            "Compile. SafeIndex gets its value when you call PlaceMines."
          ]
        },
        {
          "title": "Leave the first square out of the list",
          "where": "PlaceMines → first For Loop Body",
          "do": "From Loop Index compare Integer != SafeIndex. Branch on the result. TRUE → Add CandidateIndexes(Item=Loop Index); FALSE → do nothing. The For Loop Completed should now have an array of exactly 35 valid candidates, missing the clicked square.",
          "why": "Excluding the first clicked index guarantees first-click safety before anything is shuffled or revealed.",
          "check": "If SafeIndex is 0, the loop should add 1 to 35 to the list and skip 0.",
          "helpTopics": [
            "array",
            "branch"
          ],
          "actions": [
            "Inside PlaceMines, find the first For Loop (0 through 35).",
            "Drag from Loop Index (green) → Not Equal (Integer). Compare it to SafeIndex.",
            "Connect Loop Body white pin → Branch and put Not Equal output on Branch Condition.",
            "From CandidateIndexes (Get) create Add (Array). Connect Loop Index to Add Item.",
            "Connect Branch True white pin → Add white pin. Leave Branch False empty.",
            "Compile. When this loop completes, the array will contain every index except the first clicked one."
          ]
        },
        {
          "title": "Shuffle the list once",
          "where": "PlaceMines → first For Loop Completed",
          "do": "From CandidateIndexes Array drag a wire → search Shuffle (Array Shuffle). Connect first For Loop Completed white execution to Shuffle, then a SECOND For Loop First=0 Last=MineCount-1. The array is shuffled in place; no 'Shuffled' variable needed.",
          "why": "Shuffling a unique list gives fair randomness without an unreliable repeat-until-unused loop.",
          "check": "Check the first loop connects to Shuffle through Completed. This shuffles the list once, after all the candidates are in it.",
          "helpTopics": [
            "array",
            "exec"
          ],
          "actions": [
            "Still inside PlaceMines, drag CandidateIndexes (Get) → Shuffle (Array).",
            "Drag from Completed on the first For Loop to the white input on Shuffle.",
            "Drag from the white output on Shuffle and add a second For Loop.",
            "Set second For Loop First Index=0. For Last Index, drag MineCount (Get) → Integer Subtract 1. Connect that result.",
            "Do not call Shuffle inside either Loop Body. It happens once before choosing mines."
          ]
        },
        {
          "title": "Place mines on the first six squares in the shuffled list",
          "where": "PlaceMines → second For Loop Body",
          "do": "Get CandidateIndexes[second Loop Index]; that result is the selected mine's INTEGER index. Get Cells[selected index] (BLUE WBP_MineCell reference). Drag from that BLUE pin → Set IsMine=true on that Cell instance. Wire Loop Body white exec into Set IsMine. After second Loop Completed, PlaceMines is done. Do not call Random Integer again here.",
          "why": "Using the first six shuffled candidates guarantees exactly six distinct mines every time.",
          "check": "When MineCount is 6, the second loop uses entries 0 to 5. Each entry points to a different square.",
          "helpTopics": [
            "array",
            "get-set"
          ],
          "actions": [
            "In PlaceMines, find the white Loop Body pin on the second For Loop.",
            "From CandidateIndexes (Get) choose Get (Array) and connect second Loop Index to its Index. This green output is the selected cell index.",
            "From Cells (Get) choose Get (Array). Connect the selected index to its Index.",
            "From the returned blue WBP_MineCell reference drag and search Set IsMine (the Set on this cell object, not on the Board). Tick true.",
            "Connect second Loop Body white pin → Set IsMine white pin.",
            "Compile. Six unique cells are marked because Shuffle returned six different candidate indexes."
          ]
        },
        {
          "title": "Run PlaceMines on the first reveal",
          "where": "WBP_MineBoard → CellPressed Event Graph",
          "do": "Remove the old index debug Print String. Entry → Branch(NOT Finished). On True Branch(WantsFlag); leave WantsFlag=True for Stage 6. On WantsFlag=False: Get Cells[PressedIndex] and Branch(NOT IsFlagged AND NOT IsOpen). FALSE does nothing: clicking a flagged/open tile is NOT a first reveal. TRUE → Branch(NOT Started). When NOT Started is True, CALL PlaceMines(SafeIndex=PressedIndex) → Set Started=true → Print String 'FIRST CLICK PREPARED'. When NOT Started is False, Print String 'SAME MINES'. The next stage replaces these two prints with a TryReveal call. Keep the new guard so a flag cannot start the game.",
          "why": "Only the first valid reveal should plant mines; later reveals must use the same hidden board.",
          "check": "On the first reveal you should see FIRST CLICK PREPARED. On the next reveal you should see SAME MINES. Right-clicking should show neither message.",
          "helpTopics": [
            "branch",
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph → red CellPressed. Remove the temporary Print String.",
            "From red CellPressed create Branch with Condition NOT Finished. Join the white execution pins on CellPressed and Branch.",
            "From True, add a Branch with Condition WantsFlag. Leave its True pin unused until Stage 6.",
            "From False on the WantsFlag Branch, get Cells[PressedIndex]. Read IsFlagged and IsOpen from that cell.",
            "Add a Branch. Use NOT IsFlagged AND NOT IsOpen for Condition. Leave False empty so the game ignores a flagged or open square.",
            "Drag from True and add a Branch with NOT Started as its Condition.",
            "From NOT Started True: Call PlaceMines. Connect PressedIndex → SafeIndex. After it, Set Started=true, then Print String FIRST CLICK PREPARED.",
            "From NOT Started False: Print String SAME MINES.",
            "Compile and press Play. Left-click a covered square, then try a second square. Stop Play and try a right-click first."
          ]
        },
        {
          "title": "Test two different starting squares",
          "where": "PlaceMines → second loop; L_Minesweeper Play",
          "do": "Temporarily add a Print String after Set IsMine that prints the candidate mine index. Restart Play and left click cell 0: exactly six DIFFERENT indices print, none zero. Stop and play again, first click index 18: six different indices print, none 18. Remove this debug Print String and Save.",
          "why": "A six-index print test proves random placement and first-click safety before complicated reveal logic hides errors.",
          "check": "Six non-overlapping mines every run, and the chosen first-click index is safe.",
          "helpTopics": [
            "debug",
            "playtest"
          ],
          "actions": [
            "Open PlaceMines and find Set IsMine=true inside the second For Loop Body.",
            "Temporarily add a Print String after it. Feed the selected integer mine index into In String using a conversion node.",
            "Press Play, left-click cell 0. Verify six different indexes print and none is 0.",
            "Stop Play, press Play again and first-click cell 18. Verify none of the six printed indexes is 18.",
            "Remove this temporary Print String so Set IsMine remains in the loop.",
            "Compile and Save. Do not leave debug prints in the finished game."
          ]
        }
      ],
      "names": [
        {
          "name": "MineCount",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Integer • 6"
        },
        {
          "name": "Started",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Boolean • false"
        },
        {
          "name": "Finished",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Boolean • false"
        },
        {
          "name": "Won",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Boolean • false"
        },
        {
          "name": "SafeOpened",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Integer • 0"
        },
        {
          "name": "FlagsPlaced",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Integer • 0"
        },
        {
          "name": "CandidateIndexes",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Integer Array"
        },
        {
          "name": "IsMine",
          "kind": "Variable",
          "owner": "WBP_MineCell",
          "at": 2,
          "type": "Boolean • false"
        },
        {
          "name": "IsOpen",
          "kind": "Variable",
          "owner": "WBP_MineCell",
          "at": 2,
          "type": "Boolean • false"
        },
        {
          "name": "IsFlagged",
          "kind": "Variable",
          "owner": "WBP_MineCell",
          "at": 2,
          "type": "Boolean • false"
        },
        {
          "name": "AdjacentMines",
          "kind": "Variable",
          "owner": "WBP_MineCell",
          "at": 2,
          "type": "Integer • 0"
        },
        {
          "name": "PlaceMines",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 4
        },
        {
          "name": "SafeIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "PlaceMines Function",
          "at": 4,
          "type": "Integer"
        }
      ],
      "check": "Check the results you saw in Task 9. In each game the six mine indexes should be different from one another and from your first square.",
      "fix": "If the mines move after each click, check the NOT Started branch. Set Started to true as soon as PlaceMines finishes.",
      "commonMistake": "If a mine appears twice or hits the first square, check CandidateIndexes. Clear it, skip SafeIndex, shuffle once and use the first six entries.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "clues",
      "title": "Count the mines around each square",
      "tier": "Essential",
      "outcome": "A clue counts mines in the squares next to it, including diagonals. A corner has three neighbours, an edge has five and a middle square has eight.",
      "beforeStart": "Check that the first reveal places six mines. Open WBP_MineCell and find the Integer called AdjacentMines.",
      "steps": [
        {
          "title": "Create the IsMineAt function",
          "where": "WBP_MineBoard → Functions +",
          "do": "Create Function IsMineAt. Function Inputs Row(Integer) and Column(Integer); Output HasMine(Boolean). Compile. Inputs and output are PINS on the Function, not saved Board Variables.",
          "why": "A boundary-safe helper makes every neighbour lookup reusable by the later counting function.",
          "check": "IsMineAt takes row/column and returns Boolean HasMine.",
          "helpTopics": [
            "function",
            "function-input"
          ],
          "actions": [
            "Open WBP_MineBoard → My Blueprint → Functions → +. Name the new Function IsMineAt.",
            "Select the purple Entry node. In Details → Inputs click + and create Row (Integer), then Column (Integer).",
            "Select the Function and in Details → Outputs create HasMine (Boolean).",
            "Compile. Check that Row and Column are inputs and HasMine is the output on IsMineAt."
          ]
        },
        {
          "title": "Check the row and column are on the board",
          "where": "IsMineAt graph",
          "do": "Entry → Branch with condition Row>=0 AND Row<6 AND Column>=0 AND Column<6. On FALSE connect a Return Node with HasMine=false. On TRUE continue. Create the comparisons from green integer pins and join red booleans with AND Boolean.",
          "why": "Corner and edge cells have fewer neighbours; checking bounds prevents invalid Array access.",
          "check": "Coordinates outside 0..5 immediately return false. No invalid Array Get.",
          "helpTopics": [
            "branch",
            "math"
          ],
          "actions": [
            "In IsMineAt, drag from Row pin → Integer >= 0. Make another comparison Row < 6.",
            "Repeat for Column >= 0 and Column < 6.",
            "Connect all four comparison results with Boolean AND nodes.",
            "From Function Entry white pin, connect Branch. Connect the final AND result to Condition.",
            "Connect the False pin on Branch to a Return Node with HasMine=false. Only the True branch may read an Array."
          ]
        },
        {
          "title": "Read IsMine from the square you found",
          "where": "IsMineAt Branch TRUE",
          "do": "Compute index=(Row*6)+Column using Multiply(Integer) and Add(Integer). Get Cells[index], from its BLUE WBP_MineCell reference read IsMine. Connect to Return Node.HasMine; wire white exec Branch TRUE into that Return. Use two Return Nodes instead of merging exec paths.",
          "why": "Flattening row and column back into Row*6+Column retrieves the exact Widget that owns IsMine.",
          "check": "IsMineAt(0,0) looks up Cells[0], IsMineAt(5,5) looks up Cells[35].",
          "helpTopics": [
            "get-set",
            "math"
          ],
          "actions": [
            "From Row make Integer Multiply by 6. Add Column with Integer Add. This green result is the cell index.",
            "Get Cells (Array) → Get node. Connect the calculated index.",
            "Drag from the resulting blue WBP_MineCell reference → Get IsMine (Boolean).",
            "Connect the True pin on Branch to a Return Node and connect Get IsMine to its HasMine output.",
            "Compile. Out-of-bounds positions return false without indexing Cells."
          ]
        },
        {
          "title": "Create CountAdjacentMines and its local variables",
          "where": "WBP_MineBoard → Functions +",
          "do": "Make Function CountAdjacentMines with Input CheckIndex(Integer) and Output Count(Integer). In My Blueprint → Local Variables create ThisRow(Integer), ThisColumn(Integer), RunningCount(Integer). Entry → Set ThisRow=CheckIndex DIV 6 → Set ThisColumn=CheckIndex MOD 6 → Set RunningCount=0. These are LOCAL to this Function, not global Board Variables.",
          "why": "Local values hold temporary calculations; they are not duplicated across the whole Board.",
          "check": "CountAdjacentMines has one input, one output and three local integer variables.",
          "helpTopics": [
            "local",
            "function-input"
          ],
          "actions": [
            "Create Function CountAdjacentMines in WBP_MineBoard. Add Function input CheckIndex (Integer) and Function output Count (Integer).",
            "With this Function selected in My Blueprint, create local variable ThisRow (Integer).",
            "Create local variables ThisColumn (Integer) and RunningCount (Integer).",
            "From Function Entry white pin, connect Set ThisRow=CheckIndex DIV 6.",
            "Then Set ThisColumn=CheckIndex MOD 6. Then Set RunningCount=0.",
            "Compile. All three are local variables inside CountAdjacentMines."
          ]
        },
        {
          "title": "Loop through the eight neighbours",
          "where": "CountAdjacentMines after RunningCount=0",
          "do": "Add OUTER For Loop First Index=-1 Last Index=1 (its Index is DR). Connect Outer Loop Body → INNER For Loop First Index=-1 Last Index=1 (its Index is DC). On INNER Loop Body create Branch(Condition= (DR!=0) OR (DC!=0)) to skip the centre offset 0,0. Outer Loop Completed → Return Node(Count=RunningCount).",
          "why": "Two loops are a compact way to visit all surrounding offsets instead of manually making eight sets of nodes.",
          "check": "The loops visit nine positions. Only the centre, where both offsets are zero, should take the False path.",
          "helpTopics": [
            "exec",
            "branch"
          ],
          "actions": [
            "After Set RunningCount=0, create an outer For Loop: First Index=-1, Last Index=1.",
            "From outer Loop Body white pin, create an inner For Loop: -1 to 1.",
            "The outer green Index is the row offset. The inner green Index is the column offset. Do not create DR/DC Variables.",
            "From inner Loop Body white pin, add Branch. Make Condition (outer Index != 0) OR (inner Index != 0) using Integer Not Equal and Boolean OR.",
            "The Branch False path skips the centre cell. The True path is used next.",
            "Connect outer Loop Completed white pin → Return Node, and connect Get RunningCount to Count."
          ]
        },
        {
          "title": "Add one to the count for each mine",
          "where": "CountAdjacentMines → inner Branch TRUE",
          "do": "CALL IsMineAt(Row=ThisRow+DR, Column=ThisColumn+DC). From call white exec → Branch(HasMine). TRUE → Set local RunningCount=RunningCount+1. FALSE → no action. The inner For Loop continues automatically. Compile and do not touch SafeOpened: clue counting is not a reveal.",
          "why": "Skipping the centre avoids counting the clicked cell as its own neighbour; only surrounding mines matter.",
          "check": "Count is 0..8 and includes all legal diagonals, even at board edges.",
          "helpTopics": [
            "get-set",
            "branch"
          ],
          "actions": [
            "On the inner Branch True white output, add Call IsMineAt.",
            "For IsMineAt Row, calculate Get ThisRow + outer Loop Index with Integer Add.",
            "For IsMineAt Column, calculate Get ThisColumn + inner Loop Index.",
            "Connect Branch True white pin → Call IsMineAt white pin → another Branch white pin. Set its Condition to returned HasMine.",
            "On that second Branch True, Set RunningCount=Get RunningCount+1. Leave False unused.",
            "Compile. The loops advance automatically. No extra While Loop is needed."
          ]
        },
        {
          "title": "Save each clue in AdjacentMines",
          "where": "WBP_MineBoard → Functions +",
          "do": "Create CalculateAllClues Function. Entry → For Loop 0..35. Loop Body: Get Cells[Loop Index], CALL CountAdjacentMines(CheckIndex=Loop Index), then Set AdjacentMines on that SAME cell to returned Count. White exec drives the Set. Compile.",
          "why": "Writing every clue in one pass means later reveals only display a stored value rather than recalculate it.",
          "check": "Follow the loop from 0 to 35. Check that the same index selects the square in Cells and goes into CheckIndex.",
          "helpTopics": [
            "function",
            "exec"
          ],
          "actions": [
            "Create Function CalculateAllClues in WBP_MineBoard.",
            "From Function Entry white pin, create For Loop 0–35.",
            "On Loop Body, Get Cells[Loop Index] and keep the blue cell object reference.",
            "From the white Loop Body pin, call CountAdjacentMines with CheckIndex=Loop Index.",
            "From that blue cell object reference create Set AdjacentMines. Connect Count from CountAdjacentMines to its value.",
            "Follow the white wires from Loop Body → Call CountAdjacentMines → Set AdjacentMines. Compile."
          ]
        },
        {
          "title": "Calculate the clues after placing the mines",
          "where": "WBP_MineBoard → CellPressed first-click path",
          "do": "Insert CALL CalculateAllClues BETWEEN PlaceMines(SafeIndex=PressedIndex) and Set Started=true. Do not calculate on Event Construct or before the six mines exist.",
          "why": "Clues must be calculated after the shuffled mines are assigned, otherwise every tile would show zero.",
          "check": "Follow the first-click wire. PlaceMines should run first, then CalculateAllClues, then Set Started.",
          "helpTopics": [
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph → CellPressed. Find the first-click execution chain Call PlaceMines → Set Started=true.",
            "Insert a Call CalculateAllClues between them.",
            "Follow the white wires. PlaceMines → CalculateAllClues → Set Started=true.",
            "Leave later-click calls unchanged. You must not recalculate clues on every click.",
            "Compile and Save."
          ]
        },
        {
          "title": "Test with one mine, then put the other five back",
          "where": "WBP_MineBoard MineCount default; Play",
          "do": "TEMPORARILY set MineCount=1. On first click add a temporary Print String for each cell's index and clue after Set AdjacentMines. No number can exceed 1; only the eight neighbours of that single mine (fewer at edges) show 1. Restore MineCount=6, remove debug print, Compile and Save.",
          "why": "A one-mine test makes the eight-neighbour maths easy to check visually before moving to six mines.",
          "check": "With one mine, only the squares next to it should print 1. Check MineCount is back at 6 and compile again.",
          "helpTopics": [
            "debug",
            "playtest"
          ],
          "actions": [
            "Temporarily change MineCount default from 6 to 1 in WBP_MineBoard, then Compile.",
            "Inside CalculateAllClues temporarily add Print String after Set AdjacentMines, showing Loop Index and returned Count.",
            "Play and first-click any tile. All clues must be 0 or 1, with 1 only around the single mine.",
            "Stop Play. Delete the temporary Print String.",
            "Restore MineCount default 6; Compile and Save."
          ]
        }
      ],
      "names": [
        {
          "name": "IsMineAt",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 1
        },
        {
          "name": "Row",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "IsMineAt Function",
          "at": 1,
          "type": "Integer"
        },
        {
          "name": "Column",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "IsMineAt Function",
          "at": 1,
          "type": "Integer"
        },
        {
          "name": "HasMine",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "IsMineAt Function output",
          "at": 1,
          "type": "Boolean"
        },
        {
          "name": "CountAdjacentMines",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 4
        },
        {
          "name": "CheckIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "CountAdjacentMines Function",
          "at": 4,
          "type": "Integer"
        },
        {
          "name": "Count",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "CountAdjacentMines Function output",
          "at": 4,
          "type": "Integer"
        },
        {
          "name": "ThisRow",
          "kind": "Local Integer Variable",
          "owner": "CountAdjacentMines Function",
          "at": 4
        },
        {
          "name": "ThisColumn",
          "kind": "Local Integer Variable",
          "owner": "CountAdjacentMines Function",
          "at": 4
        },
        {
          "name": "RunningCount",
          "kind": "Local Integer Variable",
          "owner": "CountAdjacentMines Function",
          "at": 4
        },
        {
          "name": "CalculateAllClues",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 7
        }
      ],
      "check": "With one mine, only its neighbours should show 1. The other counts should be 0. Restore six mines and check for array errors at the edges.",
      "fix": "If every clue is 0, run CalculateAllClues after PlaceMines. If Unreal reports an invalid index, check both coordinates in IsMineAt before reading Cells.",
      "commonMistake": "Use OR between the two offset comparisons. With AND, you’ll miss the squares directly above, below and either side.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "reveal",
      "title": "Reveal squares and end the game on a mine",
      "tier": "Essential",
      "outcome": "A safe square shows its number or stays blank if the count is zero. Hit a mine and all six mines show a red X.",
      "beforeStart": "Check that CellPressed receives each click and that CalculateAllClues runs after PlaceMines.",
      "steps": [
        {
          "title": "Create UpdateCellLook in WBP_MineCell",
          "where": "WBP_MineCell → Functions +",
          "do": "Create UpdateCellLook. Use the existing Widget components CellBorder and CellText plus CELL variables IsOpen, IsMine, IsFlagged, AdjacentMines. Do not add new Variables named 'Colour', 'F' or 'Number'; those are values used on nodes.",
          "why": "The Cell owns its appearance; the Board should change state rather than duplicate text and colour logic.",
          "check": "UpdateCellLook exists on WBP_MineCell.",
          "helpTopics": [
            "function"
          ],
          "actions": [
            "Open WBP_MineCell → My Blueprint → Functions → +. Name this Function UpdateCellLook.",
            "Drag existing CellText and CellBorder Designer widgets into its graph as Get.",
            "Drag existing cell Variables IsOpen, IsMine, IsFlagged and AdjacentMines into the graph as Get.",
            "From purple Entry white pin, create Branch, Condition=Get IsOpen. False is covered; True is open.",
            "Do not create a second Variable called Colour or Number."
          ]
        },
        {
          "title": "Show a covered square or a flag",
          "where": "UpdateCellLook graph",
          "do": "Entry → Branch(IsOpen). FALSE → Branch(IsFlagged). On FALSE/covered set CellText.SetText('') then CellBorder.Set Brush Color Slate Grey (LinearColor .3,.35,.4,1). On TRUE/flagged set CellText.SetText('F') then CellBorder.Set Brush Color Yellow (.9,.75,.15,1). Use SEPARATE execution paths. Compile.",
          "why": "Covered and flagged cells are both unrevealed but need different colours and symbols.",
          "check": "Follow both paths. A covered square should have no text on grey. A flag should show F on yellow.",
          "helpTopics": [
            "widget",
            "branch"
          ],
          "actions": [
            "From UpdateCellLook IsOpen False add Branch Condition=Get IsFlagged.",
            "From IsFlagged False: drag CellText → SetText to blank. Connect its white output → CellBorder.Set Brush Color R=.30,G=.35,B=.40,A=1.",
            "From IsFlagged True: CellText.SetText F → CellBorder.Set Brush Color R=.90,G=.75,B=.15,A=1.",
            "Wire each path separately, then compile."
          ]
        },
        {
          "title": "Display a number, a blank square or a mine",
          "where": "UpdateCellLook IsOpen TRUE output",
          "do": "Branch(IsMine). TRUE set CellText='X' and Border Brush Color red (.8,.15,.2,1). FALSE Branch(AdjacentMines==0): zero -> CellText=''; number -> convert AdjacentMines Integer to Text and SetText. Then set safe cell Border Brush Color light grey (.72,.78,.8,1) on EACH safe path. Compile.",
          "why": "A blank zero, a number and an exploded mine are three visibly different states a player must understand.",
          "check": "Check each path. A mine shows X on red, a zero leaves the square blank and any other count appears as a number.",
          "helpTopics": [
            "widget",
            "branch"
          ],
          "actions": [
            "From UpdateCellLook IsOpen True add Branch Condition=Get IsMine.",
            "Mine True: CellText.SetText X → CellBorder.Set Brush Color R=.80,G=.15,B=.20,A=1.",
            "Mine False: add Branch Condition=(Get AdjacentMines == 0).",
            "Zero True: CellText.SetText blank → CellBorder.Set Brush Color R=.72,G=.78,B=.80,A=1.",
            "Number False: AdjacentMines → ToText(Int) → CellText.SetText → same pale Set Brush Color.",
            "Check the white wires on each path, then compile."
          ]
        },
        {
          "title": "Update each square as you create it",
          "where": "WBP_MineBoard → NewGame For Loop Body",
          "do": "After Add Child to Uniform Grid, call UpdateCellLook on the Created WBP_MineCell reference within the Loop Body. Keep BoardRef=Self and CellIndex=Loop Index. Compile and Play: the '?' placeholders disappear in favour of grey covered cells.",
          "why": "Refreshing each new cell removes the temporary question mark and ensures a consistent starting board.",
          "check": "NewGame shows 36 blank covered squares, not '?'.",
          "helpTopics": [
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard Event Graph → red NewGame. Find For Loop → Create Widget → Add Child to Uniform Grid.",
            "From Create Widget Return Value blue reference drag → Call UpdateCellLook.",
            "Connect the white output of Add Child to Uniform Grid to Call UpdateCellLook.",
            "Compile and Play: all 36 covered cells should now show blank grey tiles, not '?' characters."
          ]
        },
        {
          "title": "Open a safe square and count it once",
          "where": "WBP_MineBoard → Functions +",
          "do": "Create OpenOneSafe with Input OpenIndex(Integer). Get Cells[OpenIndex], promote to LOCAL TargetCell (WBP_MineCell Object Reference) inside OpenOneSafe. Branch(NOT TargetCell.IsOpen AND NOT TargetCell.IsFlagged AND NOT TargetCell.IsMine). TRUE → Set TargetCell.IsOpen=true → Set Board.SafeOpened=SafeOpened+1 → call TargetCell.UpdateCellLook. FALSE does nothing. Compile.",
          "why": "A reveal guard prevents repeated clicks and flags from incorrectly raising the number of safe cells opened.",
          "check": "Follow the True path. It should set IsOpen before adding 1 to SafeOpened. The next click on that square will take the False path.",
          "helpTopics": [
            "function",
            "branch"
          ],
          "actions": [
            "Create function OpenOneSafe in WBP_MineBoard. Add input OpenIndex (Integer) on its purple Entry.",
            "Get Cells[OpenIndex]. Promote the blue cell reference to local variable TargetCell (WBP_MineCell Object Reference).",
            "Connect Entry white pin → Set TargetCell → Branch Condition=(NOT TargetCell.IsOpen AND NOT TargetCell.IsFlagged AND NOT TargetCell.IsMine).",
            "On Branch True set TargetCell.IsOpen=true → Set board SafeOpened=SafeOpened+1 → Call TargetCell.UpdateCellLook.",
            "Leave Branch False empty; Compile. Clicking the same cell twice must not increment SafeOpened twice."
          ]
        },
        {
          "title": "Create the EndGame event",
          "where": "WBP_MineBoard → Event Graph",
          "do": "Add Custom Event EndGame with Boolean Input DidWin. Entry → Branch(NOT Finished). TRUE → Set Finished=true → Set Won=DidWin → Branch(DidWin). True set StatusText='Minefield cleared!'; False set StatusText='BOOM! Game over.' The clock is added later. Do not build a second EndGame for losing.",
          "why": "One EndGame event handles both outcomes, keeping the finished check and later timer shutdown in one place.",
          "check": "One shared event handles victory or loss, never twice.",
          "helpTopics": [
            "custom-event",
            "branch"
          ],
          "actions": [
            "In WBP_MineBoard Event Graph add red Custom Event EndGame. Add Input DidWin (Boolean) on that event.",
            "EndGame white pin → Branch Condition=NOT Finished. Leave False empty.",
            "On True Set Finished=true → Set Won=DidWin → Branch Condition=DidWin.",
            "On DidWin True get StatusText → SetText Minefield cleared!",
            "On DidWin False get StatusText → SetText BOOM! Game over.",
            "Compile. Keep one EndGame event for both outcomes."
          ]
        },
        {
          "title": "Show all six mines when you lose",
          "where": "EndGame → losing StatusText path",
          "do": "After setting 'BOOM! Game over.', add For Loop 0..35. Loop Body: Get Cells[Index] → Branch(IsMine). True → Set that cell.IsOpen=true → Call its UpdateCellLook. False does nothing. This is an intentional reveal of mines; DO NOT call OpenOneSafe to reveal them.",
          "why": "Showing all mines after an explosion gives clear feedback about why the player lost.",
          "check": "On the loss path, the loop should visit all 36 cells. Only the True pin from IsMine should lead to Set IsOpen.",
          "helpTopics": [
            "exec"
          ],
          "actions": [
            "Inside EndGame find SetText BOOM! Game over.",
            "From its white output add For Loop 0..35.",
            "On Loop Body get Cells[Loop Index] and from the blue cell ref Get IsMine.",
            "Branch Condition=IsMine. On True Set IsOpen=true on that cell → Call that cell.UpdateCellLook.",
            "Leave False unconnected; Compile. All mines reveal only when the player loses."
          ]
        },
        {
          "title": "Send each reveal to TryReveal",
          "where": "WBP_MineBoard → Event Graph and existing CellPressed",
          "do": "Add Custom Event TryReveal with Integer Input RevealIndex. Inside: Get Cells[RevealIndex] → Branch(IsOpen OR IsFlagged), TRUE do nothing; FALSE → Branch(IsMine). Mine TRUE: Set cell.IsOpen=true → UpdateCellLook → CALL EndGame(DidWin=false). Mine FALSE: CALL OpenOneSafe(OpenIndex=RevealIndex). In CellPressed KEEP the existing NOT IsFlagged AND NOT IsOpen pre-check. Replace the first-click and later debug Prints with CALL TryReveal(PressedIndex) on both paths, after any first-click PlaceMines → CalculateAllClues → Started=true. Leave WantsFlag TRUE unused until Stage 6.",
          "why": "TryReveal separates ordinary clicks from mine placement and determines whether a tile reveals safely or explodes.",
          "check": "First click cannot explode. Later click on a mine ends the round. Safe clicked tiles reveal numbers.",
          "helpTopics": [
            "custom-event",
            "branch"
          ],
          "actions": [
            "In WBP_MineBoard add red Custom Event TryReveal, input RevealIndex (Integer).",
            "Get Cells[RevealIndex]. Branch Condition=(cell.IsOpen OR cell.IsFlagged); True does nothing.",
            "False → Branch Condition=cell.IsMine. Mine True: Set cell.IsOpen=true → Call cell.UpdateCellLook → Call EndGame(DidWin=false).",
            "Mine False: Call OpenOneSafe(OpenIndex=RevealIndex).",
            "Find red CellPressed. Replace FIRST CLICK PREPARED Print String with Call TryReveal(RevealIndex=PressedIndex).",
            "Replace SAME MINES Print String with another Call TryReveal. Both calls should lead to the same red event.",
            "For the first click, wire the nodes in this order. PlaceMines → CalculateAllClues → Set Started=true → TryReveal. Later clicks call TryReveal directly.",
            "Compile."
          ]
        },
        {
          "title": "Test a safe click and a mine",
          "where": "L_Minesweeper → Play",
          "do": "Left click a safe tile; its number or blank appears. Click it twice, verifying it changes no further. Keep opening until you hit a mine: exactly six X appear and then no cell responds. Stop Play to restart at this stage; the New Game button is wired later.",
          "why": "Testing repeated clicks and a deliberate loss catches scoring bugs before introducing flags and flood clearing.",
          "check": "All safe and mine reveal paths behave correctly and block double counting.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Compile and save Board and Cell Widgets.",
            "Play and left-click a covered tile. The first click must be safe.",
            "Click the same tile again; SafeOpened must not change.",
            "Keep revealing until you hit a mine. All six mines should show X, and later clicks should have no effect.",
            "If clicks keep working after defeat check the NOT Finished Branch at the start of CellPressed."
          ]
        }
      ],
      "names": [
        {
          "name": "UpdateCellLook",
          "kind": "Function",
          "owner": "WBP_MineCell",
          "at": 1
        },
        {
          "name": "OpenOneSafe",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 5
        },
        {
          "name": "OpenIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "OpenOneSafe Function",
          "at": 5,
          "type": "Integer"
        },
        {
          "name": "TargetCell",
          "kind": "LOCAL WBP_MineCell Reference",
          "owner": "OpenOneSafe Function",
          "at": 5
        },
        {
          "name": "EndGame",
          "kind": "Custom Event",
          "owner": "WBP_MineBoard",
          "at": 6
        },
        {
          "name": "DidWin",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "EndGame Custom Event",
          "at": 6,
          "type": "Boolean"
        },
        {
          "name": "TryReveal",
          "kind": "Custom Event",
          "owner": "WBP_MineBoard",
          "at": 8
        },
        {
          "name": "RevealIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "TryReveal Custom Event",
          "at": 8,
          "type": "Integer"
        }
      ],
      "check": "Click a safe square twice. SafeOpened should go up just once. Find a mine and check that all six mines appear and further clicks do nothing.",
      "fix": "Still seeing question marks? Call UpdateCellLook in NewGame. For a mine on the first click, check that PlaceMines skips SafeIndex.",
      "commonMistake": "If the score doubles, check IsOpen in OpenOneSafe. If the game carries on after a mine, follow the IsMine branch in TryReveal through to EndGame.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "flags",
      "title": "Add flags and a trackpad option",
      "tier": "Essential",
      "outcome": "Right-click a covered square to mark it with an F. You’ll also add a button so players can flag squares with a trackpad.",
      "beforeStart": "Check that a mine ends the game. Find WantsFlag on CellPressed. The cell already sends this value when you click.",
      "steps": [
        {
          "title": "Add a Flag Mode button",
          "where": "WBP_MineBoard → Designer → controls Horizontal Box",
          "do": "Add Button FlagModeButton with child Text FlagModeText reading 'Mode: REVEAL'. Tick Is Variable on BOTH. Put this button beside New Game, not over MineGrid. Compile.",
          "why": "An on-screen mode control supports students using trackpads and makes the action discoverable.",
          "check": "Board shows a Flag Mode button.",
          "helpTopics": [
            "widget"
          ],
          "actions": [
            "Open WBP_MineBoard → Designer. Find the Horizontal Box beside RestartButton.",
            "Add a Button named FlagModeButton and put Text named FlagModeText inside. Set its displayed text Mode: REVEAL.",
            "Select both widgets and tick Is Variable in Details.",
            "Compile. Do not place this button inside MineGrid."
          ]
        },
        {
          "title": "Store the current mode in FlagMode",
          "where": "WBP_MineBoard → Variables +",
          "do": "Create FlagMode (Boolean default false). False means left-click reveals; True means left-click toggles flags. Right-click always flags regardless of mode. Compile.",
          "why": "One shared mode variable changes what a left click means without modifying how the Board stores tiles.",
          "check": "FlagMode is a board Variable, not part of each tile.",
          "helpTopics": [
            "variable"
          ],
          "actions": [
            "In WBP_MineBoard → My Blueprint → Variables click +. Name it FlagMode, type Boolean, default false.",
            "Compile. With FlagMode set to false, a left-click reveals a square. Set it to true to place flags. A right-click always toggles a flag."
          ]
        },
        {
          "title": "Switch modes and update the label",
          "where": "WBP_MineBoard → FlagModeButton → Details → Events → OnClicked +",
          "do": "OnClicked WHITE → Set FlagMode = NOT FlagMode → Branch(FlagMode). TRUE set FlagModeText to 'Mode: FLAG'; FALSE set to 'Mode: REVEAL'. Compile.",
          "why": "Giving the player explicit feedback about the active mode prevents accidental flags.",
          "check": "The button switches between reveal and flag displays.",
          "helpTopics": [
            "widget",
            "branch"
          ],
          "actions": [
            "In WBP_MineBoard Designer select FlagModeButton → Details → Events → + OnClicked.",
            "OnClicked white pin → Set FlagMode, value NOT (Get FlagMode).",
            "From Set FlagMode white pin, add Branch Condition=Get FlagMode.",
            "True: get FlagModeText → SetText Mode: FLAG. False: get FlagModeText → SetText Mode: REVEAL.",
            "Compile and test the label."
          ]
        },
        {
          "title": "Pass the mode to CellPressed",
          "where": "WBP_MineCell → OnMouseButtonDown override",
          "do": "Find LEFT mouse call to BoardRef.CellPressed. Replace fixed WantsFlag=false with Get BoardRef → Get FlagMode Boolean. Keep RIGHT mouse path WantsFlag=true and PressedIndex=CellIndex both places. Compile.",
          "why": "Right click should always flag; only the LEFT mouse action needs to consult the current mode.",
          "check": "On the left-click path, WantsFlag should read BoardRef.FlagMode. On the right-click path it should always be true.",
          "helpTopics": [
            "get-set",
            "exec"
          ],
          "actions": [
            "Open WBP_MineCell → OnMouseButtonDown override.",
            "Find the left-click Call CellPressed. Get BoardRef and drag from it → Get FlagMode.",
            "Connect this Boolean to WantsFlag on left-click Call CellPressed instead of false.",
            "Keep PressedIndex=Get CellIndex on both paths. Keep right-click WantsFlag=true.",
            "Compile."
          ]
        },
        {
          "title": "Place or remove a flag with ToggleFlag",
          "where": "WBP_MineBoard → Functions +",
          "do": "Create ToggleFlag with Integer Input FlagIndex. Get Cells[FlagIndex]; Branch(NOT IsOpen). TRUE → Branch(IsFlagged). Already flagged: Set IsFlagged=false, FlagsPlaced=FlagsPlaced-1, Call that cell.UpdateCellLook. Not flagged: Branch(FlagsPlaced<MineCount); TRUE Set IsFlagged=true → FlagsPlaced=FlagsPlaced+1 → UpdateCellLook. FALSE outputs do nothing. Compile.",
          "why": "The flag guard stops revealed tiles being marked and keeps the flag count inside its legal range.",
          "check": "Trace both paths. Adding a flag increases FlagsPlaced by 1 up to MineCount. Removing a flag takes 1 away.",
          "helpTopics": [
            "function",
            "branch"
          ],
          "actions": [
            "In WBP_MineBoard create function ToggleFlag with Entry Input FlagIndex (Integer).",
            "Get Cells[FlagIndex] and promote blue cell reference to local TargetCell (WBP_MineCell Object Reference).",
            "Entry white pin → Set TargetCell → Branch Condition=NOT TargetCell.IsOpen. Leave False empty.",
            "True → Branch Condition=TargetCell.IsFlagged.",
            "If already flagged: Set TargetCell.IsFlagged=false → Set board FlagsPlaced=FlagsPlaced-1 → Call TargetCell.UpdateCellLook.",
            "If not flagged: Branch Condition=FlagsPlaced < MineCount. True → Set TargetCell.IsFlagged=true → Set FlagsPlaced=FlagsPlaced+1 → Call UpdateCellLook. False does nothing.",
            "Compile."
          ]
        },
        {
          "title": "Update the flag counter",
          "where": "WBP_MineBoard → CellPressed WantsFlag TRUE and Event Graph",
          "do": "Connect WantsFlag TRUE → CALL ToggleFlag(FlagIndex=PressedIndex). Create Custom Event RefreshCounters: Set FlagsText Text using Format Text 'Flags: {Value} / 6' with Value=FlagsPlaced. Call RefreshCounters AFTER ToggleFlag and AFTER NewGame's For Loop Completed. These are CALLS to the SAME event, not two red event definitions.",
          "why": "One counter refresh point keeps the displayed flags total in sync with the Board's state.",
          "check": "Right click shows F and Flags: 1 / 6. Right-click again removes F and shows 0 / 6.",
          "helpTopics": [
            "custom-event",
            "binding"
          ],
          "actions": [
            "Open WBP_MineBoard Event Graph → red CellPressed → Branch WantsFlag. Connect True white pin → Call ToggleFlag(FlagIndex=PressedIndex).",
            "Right-click → Add Custom Event RefreshCounters (red). From its white pin get existing FlagsText → SetText.",
            "Add Format Text: Flags: {Value} / 6. Connect board FlagsPlaced to Value and resulting Text to FlagsText.SetText.",
            "Connect the white pin from Call ToggleFlag → Call RefreshCounters.",
            "In red NewGame, from For Loop Completed white pin also Call RefreshCounters. These are two calls to one event, not two definitions.",
            "Compile."
          ]
        },
        {
          "title": "Start each new game in reveal mode",
          "where": "WBP_MineBoard → NewGame state reset chain",
          "do": "Insert Set FlagMode=false and Set FlagModeText='Mode: REVEAL' in the existing NewGame chain, alongside Set FlagsPlaced=0. Do not duplicate the NewGame event or the 36-cell For Loop. Compile.",
          "why": "Mode and count must reset so an old Flag Mode choice cannot confuse the start of a fresh round.",
          "check": "NewGame restores Reveal mode and clears flags.",
          "helpTopics": [
            "get-set"
          ],
          "actions": [
            "In red NewGame's existing reset chain, after Set FlagsPlaced=0 insert Set FlagMode=false.",
            "Get existing FlagModeText → SetText Mode: REVEAL. Insert its white pins before Clear Children.",
            "Continue through the original Clear Children → Clear Cells → For Loop.",
            "Compile and Save. Do not make a second NewGame."
          ]
        },
        {
          "title": "Test both ways to place a flag",
          "where": "L_Minesweeper → Play",
          "do": "Right-click a covered tile: F. Left-click it in Reveal mode: nothing happens. Right-click again: F disappears. Click Flag Mode button, then LEFT-click a tile to flag; change mode back to Reveal and left-click another tile to open it. Right-click after the game ends does nothing.",
          "why": "Testing both mouse methods proves flags truly protect cells from reveals, not just change their colour.",
          "check": "Both flag methods work and a flagged tile cannot be revealed accidentally.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Press Play. Right-click a covered tile to make an F and show Flags: 1 / 6.",
            "Left-click that flagged tile in REVEAL mode: it must stay flagged.",
            "Right-click it again: F disappears and Flags: 0 / 6.",
            "Press Flag Mode. The label should become Mode: FLAG. Left-click an unflagged covered tile to flag.",
            "Switch to REVEAL and left-click a different tile to open.",
            "Six flags can be placed. A seventh must be refused."
          ]
        }
      ],
      "names": [
        {
          "name": "FlagModeButton",
          "kind": "Button widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 1
        },
        {
          "name": "FlagModeText",
          "kind": "Text widget (Is Variable)",
          "owner": "WBP_MineBoard",
          "at": 1
        },
        {
          "name": "FlagMode",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 2,
          "type": "Boolean • false"
        },
        {
          "name": "ToggleFlag",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 5
        },
        {
          "name": "FlagIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "ToggleFlag Function",
          "at": 5,
          "type": "Integer"
        },
        {
          "name": "RefreshCounters",
          "kind": "Custom Event",
          "owner": "WBP_MineBoard",
          "at": 6
        }
      ],
      "check": "Place six flags and try a seventh. The counter should stay at 6. Remove one and check that you can place it somewhere else. Try both controls.",
      "fix": "If right-click does nothing, check that CellBorder is Visible and OnMouseButtonDown returns Handled in WBP_MineCell.",
      "commonMistake": "If changing mode only changes the label, check the left-click call to CellPressed. Its WantsFlag pin should read BoardRef.FlagMode.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "flood",
      "title": "Open empty areas and check for a win",
      "tier": "Essential",
      "outcome": "Click a zero to open the connected blank squares and the numbers around them. Opening the last safe square wins the game.",
      "beforeStart": "Check you can reveal numbers and place flags. With six mines on the board, the player needs to open 30 safe squares.",
      "steps": [
        {
          "title": "Create the PendingIndexes array",
          "where": "WBP_MineBoard → Variables +",
          "do": "Create PendingIndexes as Integer Array. This is a simple queue of indexes waiting to be opened; it is NOT an Event named Pending or a list of Widgets. Compile.",
          "why": "The pending queue remembers squares still to check without using recursive Blueprint functions.",
          "check": "PendingIndexes shows as Integer Array on WBP_MineBoard.",
          "helpTopics": [
            "array",
            "variable"
          ],
          "actions": [
            "Open WBP_MineBoard → My Blueprint → Variables → +.",
            "Name the new Variable PendingIndexes. Set its type to Integer.",
            "Click the small container icon beside Type and choose Array (not Set).",
            "Compile. PendingIndexes stores the numbers of squares still waiting to be checked. The next task uses this list as a queue."
          ]
        },
        {
          "title": "Start a queue of squares in FloodOpen",
          "where": "WBP_MineBoard → Functions +",
          "do": "Create FloodOpen with Input StartIndex(Integer). With this Function selected, create LOCAL CurrentIndex(Integer) and CurrentCell(WBP_MineCell Object Reference). Function Entry WHITE → Clear PendingIndexes → Add(StartIndex) → WhileLoop(Condition=Length(PendingIndexes)>0). No Delay or Timer in this Function.",
          "why": "Using one Function and local variables keeps the flood algorithm separate from the click event.",
          "check": "Find CurrentIndex and CurrentCell under Local Variables in FloodOpen. The While Loop should run only while PendingIndexes contains a square.",
          "helpTopics": [
            "function",
            "local"
          ],
          "actions": [
            "Create function FloodOpen in WBP_MineBoard. Add Entry Input StartIndex (Integer).",
            "With FloodOpen selected, in My Blueprint → Local Variables create CurrentIndex (Integer).",
            "Create another local variable CurrentCell (WBP_MineCell Object Reference).",
            "From purple Entry white pin, drag PendingIndexes (Get) → Clear (Array).",
            "From Clear white pin, drag PendingIndexes → Add (Array), Item=StartIndex.",
            "After Add white pin, create While Loop. Set its Condition to Length(PendingIndexes) > 0, using Array Length and Integer Greater Than.",
            "Compile. Do not use Delay, Tick or a Timer inside this Function."
          ]
        },
        {
          "title": "Take the first square off the queue",
          "where": "FloodOpen → While Loop Body",
          "do": "LoopBody WHITE → Set LOCAL CurrentIndex=PendingIndexes[0] → Remove Index(PendingIndexes,0) → Set LOCAL CurrentCell=Cells[CurrentIndex]. Connect WHITE pins in this exact order. WITHOUT Remove Index, the While Loop cannot finish and Unreal will report an infinite loop.",
          "why": "Removing the first queued index on every pass guarantees the While Loop makes progress and eventually stops.",
          "check": "Check that Remove Index runs before you test the square. Even a square you skip must come off the queue.",
          "helpTopics": [
            "array",
            "exec"
          ],
          "actions": [
            "In FloodOpen, find the white Loop Body pin on the While Loop.",
            "Drag PendingIndexes (Get) → Get (Array), set Index=0.",
            "Drag Set local CurrentIndex into graph. Connect its value to PendingIndexes[0]. Connect Loop Body white pin → Set CurrentIndex.",
            "From PendingIndexes (Get) create Remove Index(Array), with Index=0. Connect Set CurrentIndex white pin → Remove Index white pin.",
            "Drag Cells (Get) → Get (Array), connect Get CurrentIndex to its Index.",
            "From that blue cell reference drag Set local CurrentCell. Connect Remove Index white pin → Set CurrentCell white pin.",
            "Compile. If entry 0 stays in the queue, the loop will keep reading the same square."
          ]
        },
        {
          "title": "Skip mines, flags and squares you’ve opened",
          "where": "FloodOpen after Set CurrentCell",
          "do": "Branch Condition = NOT CurrentCell.IsOpen AND NOT CurrentCell.IsFlagged AND NOT CurrentCell.IsMine. TRUE → Set CurrentCell.IsOpen=true → Set Board.SafeOpened=SafeOpened+1 → Call CurrentCell.UpdateCellLook. FALSE does nothing, so duplicates are safe. Do not CALL OpenOneSafe as well, or SafeOpened can count twice.",
          "why": "Only unopened, safe, unflagged cells should become revealed or increase SafeOpened.",
          "check": "Each newly opened safe square adds 1 to SafeOpened.",
          "helpTopics": [
            "branch",
            "get-set"
          ],
          "actions": [
            "From Set CurrentCell white pin, add Branch.",
            "For the Branch Condition, drag Get CurrentCell blue pin and read IsOpen, IsFlagged and IsMine from that cell.",
            "Combine NOT IsOpen AND NOT IsFlagged AND NOT IsMine with Boolean NOT/AND.",
            "On True Set CurrentCell.IsOpen=true → Set board SafeOpened=SafeOpened+1 → Call CurrentCell.UpdateCellLook.",
            "Leave False empty so previously opened or flagged cells are skipped.",
            "Compile. Check that only this path adds 1 to SafeOpened. Calling OpenOneSafe here could count a square twice."
          ]
        },
        {
          "title": "Look for neighbours when the clue is zero",
          "where": "FloodOpen after UpdateCellLook",
          "do": "Add Branch(CurrentCell.AdjacentMines==0). TRUE compute Row=CurrentIndex DIV6 and Col=CurrentIndex MOD6. Add OUTER For Loop -1..1 (Index=DR), its LoopBody → INNER For Loop -1..1 (Index=DC). On INNER LoopBody Branch((DR!=0) OR (DC!=0)) to skip centre. This duplicates the grid neighbour maths but NOT the mine placement.",
          "why": "A zero means no adjacent mines, so its neighbours are safe to queue; a numbered square stops the expansion.",
          "check": "Only a zero spreads. A numbered cell does not continue spreading.",
          "helpTopics": [
            "math",
            "branch"
          ],
          "actions": [
            "Drag from the white output on CurrentCell.UpdateCellLook. Add a Branch and set Condition to CurrentCell.AdjacentMines == 0.",
            "Follow True to check the neighbours. Leave False empty so the search stops at a number.",
            "For the Row value use Get CurrentIndex DIV 6. For Column value use Get CurrentIndex MOD 6. These are node results, not variables.",
            "From True, create an outer For Loop from -1 to 1.",
            "From its Loop Body white pin, create an inner For Loop from -1 to 1.",
            "On inner Loop Body white pin, create Branch Condition=(outer Loop Index != 0) OR (inner Loop Index != 0), skipping centre 0,0.",
            "The next task uses that True path. Do not connect a separate Return in the nested loops."
          ]
        },
        {
          "title": "Add nearby squares to the queue",
          "where": "FloodOpen → neighbour Branch TRUE",
          "do": "Calculate Row2=Row+DR and Col2=Col+DC. Branch if Row2>=0 AND Row2<6 AND Col2>=0 AND Col2<6. TRUE → NextIndex=(Row2*6)+Col2 → Add Unique(PendingIndexes,NextIndex). No need to reveal immediately: While Loop handles each queued index. Cells already open/flagged will be skipped by the earlier guard.",
          "why": "Boundary checks and Add Unique keep the queue valid and avoid excessive duplicate work.",
          "check": "Only valid board indexes 0..35 enter the queue and no mines are opened by zero expansion.",
          "helpTopics": [
            "array",
            "branch"
          ],
          "actions": [
            "From outer Loop Index calculate Row2=(CurrentIndex DIV 6) + outer Index using Integer Add.",
            "From inner Loop Index calculate Col2=(CurrentIndex MOD 6) + inner Index.",
            "From the offset Branch True white pin, add a new Branch. Set Condition=(Row2 >= 0) AND (Row2 < 6) AND (Col2 >= 0) AND (Col2 < 6).",
            "On this boundary Branch True calculate NextIndex=(Row2 * 6) + Col2 with Integer Multiply and Add.",
            "Get PendingIndexes (Integer Array) → Add Unique. Connect NextIndex to Item.",
            "Connect boundary Branch True white pin → Add Unique white pin. Leave False unused.",
            "Compile. Only indexes 0 through 35 enter the queue. No mine should be opened from a zero."
          ]
        },
        {
          "title": "Call FloodOpen from TryReveal",
          "where": "WBP_MineBoard → TryReveal, IsMine FALSE path",
          "do": "Disconnect CALL OpenOneSafe. Replace with CALL FloodOpen(StartIndex=RevealIndex). Keep the FIRST-click PlaceMines and CalculateAllClues unchanged, and the mine TRUE → EndGame(false) path unchanged. Do not call BOTH FloodOpen and OpenOneSafe.",
          "why": "Replacing the original one-cell call avoids running two reveal algorithms for the same click.",
          "check": "Clicking a blank safe cell opens multiple connected cells and bordering numbers.",
          "helpTopics": [
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard Event Graph → red TryReveal.",
            "On its safe (not-mine) branch find Call OpenOneSafe. Remove/disconnect that call node only.",
            "Drag from empty graph → Call FloodOpen. Set StartIndex=RevealIndex.",
            "Connect the safe Branch white execution to Call FloodOpen.",
            "Keep mine Branch True → EndGame(false) and the first-click PlaceMines/CalculateAllClues chain unchanged.",
            "Compile. TryReveal must call either EndGame on a mine OR FloodOpen on a safe tile, never OpenOneSafe as well."
          ]
        },
        {
          "title": "Check for a win after FloodOpen finishes",
          "where": "TryReveal → AFTER CALL FloodOpen",
          "do": "Add Branch Condition SafeOpened >= (36 - MineCount), using Integer math nodes. TRUE → CALL EndGame(DidWin=true), FALSE do nothing. For six mines win requires 30 safe opens; if testing MineCount=1 the target automatically becomes 35. Flags are NOT part of this win condition.",
          "why": "Winning depends on the number of safe cells, not where the flags happen to be placed.",
          "check": "Revealing all safe squares causes a one-time win.",
          "helpTopics": [
            "branch",
            "math"
          ],
          "actions": [
            "In red TryReveal find the safe path Call FloodOpen.",
            "From Call FloodOpen white output create Branch.",
            "For Condition use board Get SafeOpened >= (36 - Get MineCount), with Integer Subtract and Greater Or Equal.",
            "On True Call EndGame(DidWin=true). Leave False unconnected.",
            "Do not count FlagsPlaced when checking win. With six mines 30 safe cells must be opened.",
            "Compile. The victory check must run after FloodOpen has finished its While Loop."
          ]
        },
        {
          "title": "Test empty areas and flags with one mine",
          "where": "L_Minesweeper → Play",
          "do": "TEMPORARILY MineCount=1; click a zero and confirm a large clear area opens with no mine and no endless loop. Flag a square before starting and confirm flood respects its flag. Print SafeOpened briefly if needed — it must equal the number of opened safe squares. Restore MineCount=6 and remove temporary print. Compile and Save.",
          "why": "A one-mine board gives a large empty region that makes flood errors easier to see and fix.",
          "check": "A flag should stay in place when the surrounding area opens. Unflag the square to finish the test. Save with MineCount back at 6.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Temporarily set MineCount=1, Compile, then Play.",
            "Before revealing anything, flag a corner. Open a square away from the flag. Look for a blank area with numbers around its edge.",
            "Check the flag is still there. Remove it and try to finish the game. If the flagged square hides the mine, you may already have won.",
            "If necessary add temporary Print String to show SafeOpened after FloodOpen, then remove the Print.",
            "Restore MineCount default 6; Compile and Save.",
            "If an infinite loop is reported, first check While Loop Body → Remove Index(PendingIndexes,0) execution wires."
          ]
        }
      ],
      "names": [
        {
          "name": "PendingIndexes",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Integer Array"
        },
        {
          "name": "FloodOpen",
          "kind": "Function",
          "owner": "WBP_MineBoard",
          "at": 2
        },
        {
          "name": "StartIndex",
          "kind": "Input/Output pin — NOT a Variable",
          "owner": "FloodOpen Function",
          "at": 2,
          "type": "Integer"
        },
        {
          "name": "CurrentIndex",
          "kind": "Local Integer Variable",
          "owner": "FloodOpen Function",
          "at": 2
        },
        {
          "name": "CurrentCell",
          "kind": "Local WBP_MineCell Reference",
          "owner": "FloodOpen Function",
          "at": 2
        }
      ],
      "check": "Open a blank area next to a flag. The flag should stay put. Unflag any safe squares and open them to win. Each square should count once.",
      "fix": "If Unreal reports an infinite loop, follow the white wire from While Loop. Remove Index must remove entry 0 from PendingIndexes on every pass.",
      "commonMistake": "If SafeOpened exceeds 30 with six mines, skip open cells and check you’ve replaced OpenOneSafe. Only add neighbours when AdjacentMines is 0. Check IsMineAt if a mine opens.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "finish",
      "title": "Add a clock and a New Game button",
      "tier": "Essential",
      "outcome": "Start the clock on the first reveal and stop it when the player wins or loses. Let them play again without reloading the level.",
      "beforeStart": "Check you can win and lose a game. You’ll use those two results to test the clock.",
      "steps": [
        {
          "title": "Create SecondsElapsed and ClockHandle",
          "where": "WBP_MineBoard → Variables +",
          "do": "Create SecondsElapsed(Integer default 0) and ClockHandle(Timer Handle). On NewGame reset SecondsElapsed=0. These variables belong to BOARD, not CELL.",
          "why": "The round needs one clock shared by all cells, not 36 separate timers.",
          "check": "Find SecondsElapsed and ClockHandle in WBP_MineBoard. Check their types are Integer and Timer Handle.",
          "helpTopics": [
            "variable"
          ],
          "actions": [
            "Open WBP_MineBoard → My Blueprint → Variables → +.",
            "Create SecondsElapsed of type Integer, default 0.",
            "Create ClockHandle of type Timer Handle (search Timer Handle in Variable Type).",
            "Compile. Add Set SecondsElapsed=0 to the existing NewGame reset chain.",
            "Both variables belong to board. Do not create a timer on every cell."
          ]
        },
        {
          "title": "Update the clock once a second",
          "where": "WBP_MineBoard → Event Graph",
          "do": "Create Custom Event TickClock. Entry → Branch(Started AND NOT Finished). TRUE → Set SecondsElapsed=SecondsElapsed+1 → Set TimeText.Text using Format Text 'Time: {Value}' with Value=SecondsElapsed. FALSE do nothing. Compile.",
          "why": "An event owns the actual one-second update while the timer only schedules it.",
          "check": "Calling TickClock updates the label and count only while game is active.",
          "helpTopics": [
            "custom-event",
            "binding"
          ],
          "actions": [
            "In WBP_MineBoard Event Graph right-click → Add Custom Event. Name it TickClock.",
            "From TickClock white pin, add Branch Condition=(Get Started AND NOT Get Finished).",
            "On True Set SecondsElapsed=Get SecondsElapsed+1.",
            "From its white output drag existing TimeText (Get) → SetText.",
            "Create Format Text with Time: {Value}. Feed SecondsElapsed into Value and the formatted Text into SetText.",
            "Leave Branch False unused; Compile."
          ]
        },
        {
          "title": "Start the clock on the first reveal",
          "where": "CellPressed → first-click branch",
          "do": "Find PlaceMines → CalculateAllClues → Set Started=true. AFTER Set Started, add Set Timer by Event with Time=1.0, Looping=true, Delegate Create Event bound to TickClock. Set ClockHandle from Timer Return Value. Then call TryReveal. The later-click branch calls TryReveal directly. The NOT IsFlagged AND NOT IsOpen pre-check before mine placement must remain: clicking a flag must never start the clock and does not start another timer.",
          "why": "The first valid reveal starts the game; flags and later clicks must not start extra timers.",
          "check": "Place a flag. The clock should stay at 0. Reveal a square and check that the clock goes up by one each second.",
          "helpTopics": [
            "timer",
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph → red CellPressed. Find the white wires for the first click Call PlaceMines → Call CalculateAllClues → Set Started=true.",
            "Immediately after Set Started add Set Timer by Event. Set Time=1.0 and tick Looping=true.",
            "Connect the red delegate output of the existing TickClock Custom Event to Set Timer by Event's Event pin (or create a matching delegate bound to TickClock). Do not connect TickClock as a normal white execution call.",
            "From Set Timer by Event Return Value → Set the board ClockHandle variable.",
            "Connect the white execution pins in order. Set Started → Set Timer by Event → Set ClockHandle → Call TryReveal.",
            "Leave the later-click path Call TryReveal unchanged. Compile. One timer starts at the first eligible reveal, not when flagging."
          ]
        },
        {
          "title": "Stop the clock when the game ends",
          "where": "EndGame existing event",
          "do": "After Set Finished=true and Set Won=DidWin, call Clear and Invalidate Timer by Handle(ClockHandle) before showing win/loss StatusText. Do not add second EndGame events or restart the timer here.",
          "why": "Stopping the timer at one common end point prevents the score screen from changing after the game finishes.",
          "check": "Win or defeat freezes the timer and prevents later input.",
          "helpTopics": [
            "timer"
          ],
          "actions": [
            "Open WBP_MineBoard → Event Graph → red EndGame.",
            "Find the True path: Set Finished=true → Set Won=DidWin → Branch(DidWin).",
            "Between Set Won and Branch(DidWin), insert Clear and Invalidate Timer by Handle.",
            "Get board ClockHandle and connect it to that Timer node's Handle pin.",
            "Connect the white execution pins in order. Set Won → Clear and Invalidate Timer by Handle → existing DidWin Branch.",
            "Compile. Both loss and victory now stop the same timer."
          ]
        },
        {
          "title": "Connect the New Game button",
          "where": "WBP_MineBoard Designer → RestartButton → Details → Events → OnClicked +",
          "do": "Connect Button OnClicked → CALL NewGame. Do not use Open Level or Create Widget again: NewGame already clears and creates the 36 cell Widgets. Compile.",
          "why": "The button should reuse NewGame so it does not create extra whole Board widgets.",
          "check": "The button works even after a win or loss.",
          "helpTopics": [
            "widget",
            "custom-event"
          ],
          "actions": [
            "Open WBP_MineBoard → Designer → select the existing RestartButton.",
            "In Details → Events click + beside OnClicked.",
            "In Event Graph drag from the OnClicked white pin and search Call NewGame (blue call to existing event).",
            "Connect OnClicked white pin → Call NewGame.",
            "Compile and Save. Do not create another WBP_MineBoard Widget or reopen the level."
          ]
        },
        {
          "title": "Reset the board, flags and clock",
          "where": "WBP_MineBoard → existing NewGame Event Graph",
          "do": "At the VERY START of NewGame: Clear and Invalidate Timer by Handle(ClockHandle) → Set Started=false → Finished=false → Won=false → SafeOpened=0 → FlagsPlaced=0 → FlagMode=false → SecondsElapsed=0 → Clear CandidateIndexes → Clear PendingIndexes → Set TimeText='Time: 0' → Set StatusText='Left-click reveal • Right-click flag' → Set FlagModeText='Mode: REVEAL'. THEN the existing Clear Children(MineGrid) → Clear Cells → For Loop(0..35), which calls UpdateCellLook for each spawned cell. After Loop Completed call RefreshCounters. Keep one WHITE exec chain for the reset.",
          "why": "Clearing the timer, arrays, counters and children in one sequence makes repeated games predictable.",
          "check": "New Game resets clock, counters, mode, state, mine candidates, old Widgets and produces 36 clean cells.",
          "helpTopics": [
            "get-set",
            "exec"
          ],
          "actions": [
            "Open WBP_MineBoard Event Graph → existing red NewGame.",
            "Make Clear and Invalidate Timer by Handle the first node after NewGame. Connect Get ClockHandle to Handle.",
            "Then Set Started=false → Finished=false → Won=false → SafeOpened=0 → FlagsPlaced=0 → FlagMode=false → SecondsElapsed=0.",
            "Clear CandidateIndexes and PendingIndexes using their existing Array Get nodes and Clear(Array).",
            "Set existing TimeText text to Time: 0. Set existing StatusText text to Left-click reveal • Right-click flag.",
            "Set existing FlagModeText text to Mode: REVEAL.",
            "Continue white execution to the existing Clear Children(MineGrid) → Clear Cells → For Loop 0..35 with UpdateCellLook on each cell.",
            "After For Loop Completed Call RefreshCounters. Compile. There is still one NewGame event and one 36-cell loop."
          ]
        },
        {
          "title": "Test a win with one mine, then restore six",
          "where": "WBP_MineBoard → temporarily change MineCount, then Play",
          "do": "Set MineCount=1 temporarily. New Game, uncover the safe cells (zero expansion should help) and confirm 'Minefield cleared!' appears and timer freezes. Start a new game, flag and unflag. Then RESTORE MineCount=6, Compile, Save. The formula 36-MineCount means both test and normal play can win.",
          "why": "Testing with one mine verifies the win calculation also works when difficulty changes.",
          "check": "You can win the test game with 35 safe squares. Check MineCount is back at 6 before saving.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Temporarily select MineCount default=1 in WBP_MineBoard; Compile.",
            "Play and reveal all 35 safe tiles. Confirm Minefield cleared! appears and the timer stops.",
            "Click New Game: it must give 36 covered tiles, Flags: 0 / 6, Time: 0 and Mode: REVEAL.",
            "Test flagging and unflagging.",
            "Stop Play. Restore MineCount default=6, then Compile and Save."
          ]
        },
        {
          "title": "Lose a game and restart five times",
          "where": "L_Minesweeper → Play",
          "do": "MineCount=6. First left-click is safe. Make flags, reveal numbers, click a mine eventually: six red X appear and timer freezes. Click New Game five times: each time 36 covered cells, Flags 0/6, Time0, Mode REVEAL, safe first click and new random mines. Watch Output Log for Accessed None or infinite-loop warnings.",
          "why": "Five consecutive restarts expose stale-state bugs that a single Play test can miss.",
          "check": "One real win, one loss, working flags and repeatable New Game, with no duplicate grids or timers.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Play with MineCount=6. Confirm first left reveal never triggers a mine and the timer begins only then.",
            "Place and remove flags. Open numbered cells. Eventually reveal a mine.",
            "Look for six red Xs and the message “BOOM! Game over.” Check the clock has stopped and clicking a square does nothing.",
            "Click New Game five consecutive times. After each click check 36 covered tiles, Flags: 0 / 6, Time: 0 and Mode: REVEAL.",
            "Try one round where you reveal a large empty area. If you see an infinite-loop error check Remove Index 0 in FloodOpen."
          ]
        },
        {
          "title": "Save and test your finished game",
          "where": "WBP_MineBoard and WBP_MineCell Designer; Platforms → Windows",
          "do": "Keep enough text contrast, centre your 6×6 grid and show a hint 'Left click reveal • Right click flag • Flag Mode for trackpads'. Set Project Settings → Maps & Modes startup map to L_Minesweeper, Save everything. Package Windows if the college build environment supports it; otherwise prepare an in-editor demonstration. Do not spend hours packaging instead of testing the game.",
          "why": "The final build must be playable and understandable without needing Unreal Editor controls explained by a teacher.",
          "check": "Start the saved game from L_Minesweeper. Can you see the controls and read the numbers on the grid?",
          "helpTopics": [
            "art",
            "playtest"
          ],
          "actions": [
            "Open WBP_MineCell → Designer to check the size of CellText. In WBP_MineBoard → Designer, centre MineGrid and show the controls in StatusText.",
            "Open Project Settings → Maps & Modes. Confirm Game Default Map=L_Minesweeper.",
            "Choose File → Save All and test once using Play (not Simulate).",
            "If your college PC has the Windows SDK and permission to package, use Platforms → Windows → Package Project and select an output folder.",
            "If packaging is blocked, record an in-editor Play demonstration showing safe first click, flag, flood, loss, win and restart.",
            "Only mark the Stage 8 check complete after all game behaviours have worked."
          ]
        }
      ],
      "names": [
        {
          "name": "SecondsElapsed",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Integer • 0"
        },
        {
          "name": "ClockHandle",
          "kind": "Variable",
          "owner": "WBP_MineBoard",
          "at": 1,
          "type": "Timer Handle"
        },
        {
          "name": "TickClock",
          "kind": "Custom Event",
          "owner": "WBP_MineBoard",
          "at": 2
        }
      ],
      "check": "Win a game, lose a game and restart five times. Each new board should have 36 covered squares, no flags and a clock at zero.",
      "fix": "If the clock speeds up, check NewGame calls Clear and Invalidate Timer by Handle. If it starts on a flag, test NOT IsFlagged AND NOT IsOpen before NOT Started in CellPressed.",
      "commonMistake": "Seeing 72 squares? Clear both MineGrid and Cells before the loop. For an unsafe first click, check SafeIndex. For a missing win, compare SafeOpened with 36 - MineCount after FloodOpen.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": false
    },
    {
      "id": "polish",
      "title": "Optional practice and playtesting",
      "tier": "Creative",
      "outcome": "Watch someone play without help. Use what you notice to improve the labels or colours, then record a short demonstration.",
      "beforeStart": "You have a working game. Save a copy before making any changes.",
      "steps": [
        {
          "title": "Check the text and colours",
          "where": "WBP_MineCell → Designer",
          "do": "Increase CellText font to around 20–22, adjust square border colours so covered, flagged, safe and mine are visibly distinct. Keep Border Visible/hit-testable and Text not intercepting clicks. Do not change Array indexes or flag rules.",
          "why": "Readable clue numbers and high-contrast states matter more than decorative textures in a logic puzzle.",
          "check": "All numbers, F and X are clearly visible.",
          "helpTopics": [
            "widget"
          ],
          "actions": [
            "Open WBP_MineCell → Designer. Select CellText.",
            "Set its font size to roughly 20–22 and keep text centred.",
            "Select CellBorder and check its Visibility remains Visible (hit-testable).",
            "Play and check covered grey, flagged yellow F, numbered pale cell and mine red X are easy to tell apart.",
            "Do not change CellIndex, the 6×6 grid size or Blueprint array order."
          ]
        },
        {
          "title": "Explain the rules below the grid",
          "where": "WBP_MineBoard → Designer",
          "do": "Place a Text under the grid: 'Numbers = mines in surrounding 8 squares. Open every safe square to win.' Keep it separate from MineGrid so it does not block tile clicks.",
          "why": "Brief on-screen instructions let the player understand the objective and controls independently.",
          "check": "A newcomer understands the aim without teacher explanation.",
          "helpTopics": [
            "widget"
          ],
          "actions": [
            "Open WBP_MineBoard → Designer.",
            "Add a Text widget below MineGrid (outside the Uniform Grid Panel).",
            "Set its displayed text to Numbers = mines in surrounding 8 squares. Open all safe squares to win.",
            "Keep the instruction separate from cell Widgets so it does not intercept clicks.",
            "Compile and Save."
          ]
        },
        {
          "title": "Watch another student play",
          "where": "L_Minesweeper → Play",
          "do": "Ask a classmate to reveal a cell, flag/unflag one, switch Flag Mode, uncover an empty area, lose, restart, and eventually win. Note any point where they ask for instructions. Fix readability before adding effects.",
          "why": "A new player is more likely to find unclear interactions than the student who built them.",
          "check": "Someone who did not build it can complete the game without coaching.",
          "helpTopics": [
            "playtest"
          ],
          "actions": [
            "Ask another student to open your game without explaining the controls first.",
            "Ask them to reveal a tile, add/remove a flag and switch Flag Mode.",
            "Ask them to reveal an empty area, lose, restart and win.",
            "Write down each place they hesitate. Change labels or contrast rather than adding new game systems.",
            "Repeat the test after any improvement."
          ]
        },
        {
          "title": "Record a demonstration and explain the arrays",
          "where": "Screenshots, Teams or project evidence",
          "do": "Take screenshots of covered grid, some clue numbers and flags, and a win/lose state. Describe the Array of 36 Widgets, safe first-click candidate list and flood queue. Demonstrate restart without leaving the game.",
          "why": "Showing the mine placement, clue logic and finished game is strong evidence that the mechanics were understood.",
          "check": "Play back the recording. Can you see the flags, the result and a fresh board after each restart?",
          "helpTopics": [
            "art"
          ],
          "actions": [
            "Take screenshots showing a covered board, clue numbers, flags and a victory/defeat result.",
            "Explain how Cells stores 36 widget references and how leaving the first square out of CandidateIndexes keeps it safe.",
            "Explain how PendingIndexes keeps a queue of squares to check. FloodOpen works through that list without calling itself.",
            "Demonstrate New Game five times without reloading the level.",
            "Save the project and submit the requested evidence."
          ]
        }
      ],
      "names": [
        {
          "name": "WBP_MineBoard",
          "kind": "Existing Widget Blueprint asset",
          "owner": "Content/Minesweeper",
          "at": 0
        },
        {
          "name": "WBP_MineCell",
          "kind": "Existing Widget Blueprint asset",
          "owner": "Content/Minesweeper",
          "at": 0
        }
      ],
      "check": "Ask a new player to reveal a square, place a flag and restart. Can they tell you what the numbers mean? Save your screenshots and demonstration.",
      "fix": "If a click stops working after a layout change, check whether a new label sits over the grid.",
      "commonMistake": "Keep CellBorder set to Visible and test both mouse buttons again.",
      "studentPromise": "One step → Compile → Save → Play → confirm Check. Do not continue if the test fails.",
      "optional": true
    }
  ]
};
