/* Optional practice inside existing guides. No course completion or grades here. */
const Walkthrough=(()=>{
 const key='ue5hub:guide-checks:v1';
 // Exact source matches only. Keep the Epic documentation links on the figure.
 const local=new Map(Object.entries({
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/70b8eb57-6f94-4214-aec5-93178378c19d/creating-new-project.png": "assets/walkthrough/70b8eb57-6f94-4214-aec5-93178378c19d.webp",
 "https://dev.epicgames.com/community/api/documentation/image/3ad201cb-0b8f-4f54-92d3-b6896970d293?resizing_type=fit": "assets/walkthrough/3ad201cb-0b8f-4f54-92d3-b6896970d293.webp",
 "https://dev.epicgames.com/community/api/documentation/image/7817a540-3f6b-4059-8a57-47b3cf9031ec?resizing_type=fit": "assets/walkthrough/7817a540-3f6b-4059-8a57-47b3cf9031ec.webp",
 "https://dev.epicgames.com/community/api/documentation/image/f10cfd27-10c6-4673-a9aa-4c1d8c9fa025?resizing_type=fit": "assets/walkthrough/f10cfd27-10c6-4673-a9aa-4c1d8c9fa025.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/49757298-d433-4ab5-8da0-0009bebbd89d/content-browser-navigation-bar.png": "assets/walkthrough/49757298-d433-4ab5-8da0-0009bebbd89d.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/846ba685-3440-4abb-b515-7fc74402a95a/contentbrowserdropdown.png": "assets/walkthrough/846ba685-3440-4abb-b515-7fc74402a95a.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/b4cc035a-4fad-4b19-90d2-39d538604814/new_asset_parent_class.png": "assets/walkthrough/b4cc035a-4fad-4b19-90d2-39d538604814.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/67a54191-1b18-4e82-abb2-4f8ff258ee55/add_new_component_list.png": "assets/walkthrough/67a54191-1b18-4e82-abb2-4f8ff258ee55.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/6da79f18-bdc3-4588-9d20-e9f624bd1686/components_pane.png": "assets/walkthrough/6da79f18-bdc3-4588-9d20-e9f624bd1686.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/32c0d35b-3d57-480c-adaf-f6f9c9109ef4/draganddropbp.png": "assets/walkthrough/32c0d35b-3d57-480c-adaf-f6f9c9109ef4.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/1a1c94bb-ee27-48da-a1fa-0e58d6e2aaaf/blueprint_details_variable_callout.png": "assets/walkthrough/1a1c94bb-ee27-48da-a1fa-0e58d6e2aaaf.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/4aa6eba5-d064-4154-999e-8920f70f904a/ht23.png": "assets/walkthrough/4aa6eba5-d064-4154-999e-8920f70f904a.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/09c2041a-fb9f-436f-98c0-04f322863de6/beginplay.png": "assets/walkthrough/09c2041a-fb9f-436f-98c0-04f322863de6.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/1e704a89-2e8a-4755-ade2-7f76a96aeb90/basicconnect.png": "assets/walkthrough/1e704a89-2e8a-4755-ade2-7f76a96aeb90.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/3c8fbaad-8f3c-4849-829b-0ece960f436f/beginoverlap.png": "assets/walkthrough/3c8fbaad-8f3c-4849-829b-0ece960f436f.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/d891edb3-17af-428d-b3ce-53ed05ffc12d/myblueprintpane.png": "assets/walkthrough/d891edb3-17af-428d-b3ce-53ed05ffc12d.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/e984b7d9-6b40-4d9c-bf0c-f4ac40c0fc4b/myblueprint_variable.png": "assets/walkthrough/e984b7d9-6b40-4d9c-bf0c-f4ac40c0fc4b.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/b434ff6d-758e-4d90-8948-858f44451ad4/getvariable.png": "assets/walkthrough/b434ff6d-758e-4d90-8948-858f44451ad4.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/7aae90b4-6b4c-41a5-a6de-c04da58f511e/setvariable.png": "assets/walkthrough/7aae90b4-6b4c-41a5-a6de-c04da58f511e.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/f71f4d3e-8707-4d18-b398-fca822b66bdd/branch_example.png": "assets/walkthrough/f71f4d3e-8707-4d18-b398-fca822b66bdd.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/cd54af36-d3ee-4cc5-8283-f3ddd2d79f65/name_function_blueprint.png": "assets/walkthrough/cd54af36-d3ee-4cc5-8283-f3ddd2d79f65.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/285c04b9-ff68-41c8-b4b3-d38c7ff3aeb3/function_details.png": "assets/walkthrough/285c04b9-ff68-41c8-b4b3-d38c7ff3aeb3.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/34737c7e-d025-406b-b935-614679d3364b/2_6.png": "assets/walkthrough/34737c7e-d025-406b-b935-614679d3364b.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/fe5fe968-0fb7-4e45-83fc-b76afca4a15b/3_2.png": "assets/walkthrough/fe5fe968-0fb7-4e45-83fc-b76afca4a15b.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/f58b3f2b-2e0a-4124-b784-acdac8e7f6ce/createinterface.png": "assets/walkthrough/f58b3f2b-2e0a-4124-b784-acdac8e7f6ce.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/ca176849-4f39-4e50-bd83-e01672bddf2d/interfaceeditor.png": "assets/walkthrough/ca176849-4f39-4e50-bd83-e01672bddf2d.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/72320e42-d888-41eb-bc3f-3cf82d74743b/implemented-interfaces.png": "assets/walkthrough/72320e42-d888-41eb-bc3f-3cf82d74743b.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/f9b06694-565b-4d66-b54e-f54bc94b8083/open-graph.png": "assets/walkthrough/f9b06694-565b-4d66-b54e-f54bc94b8083.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/4f015ed8-7a52-46c9-83bc-da0fe7e009a3/implementable-function.png": "assets/walkthrough/4f015ed8-7a52-46c9-83bc-da0fe7e009a3.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/7e12bfb2-7b3e-43bc-ad16-28b87c6b522d/interface6.png": "assets/walkthrough/7e12bfb2-7b3e-43bc-ad16-28b87c6b522d.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/d6876519-ca7d-4307-87ea-f3b718ad3b95/myblueprint_eventdispatcher.png": "assets/walkthrough/d6876519-ca7d-4307-87ea-f3b718ad3b95.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/7ff64b05-8f8f-46d2-a574-a0646b951fff/event7.png": "assets/walkthrough/7ff64b05-8f8f-46d2-a574-a0646b951fff.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/c3005610-2245-4da2-b222-571a1d260012/bpqs_2_step9.png": "assets/walkthrough/c3005610-2245-4da2-b222-571a1d260012.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/10c10808-3c0e-4637-bfee-e931a8b5e308/col_collidenoevent_sphere.png": "assets/walkthrough/10c10808-3c0e-4637-bfee-e931a8b5e308.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/cf38f415-5e01-4b57-ae5b-57bc13babcfc/bpqs_5_step5.png": "assets/walkthrough/cf38f415-5e01-4b57-ae5b-57bc13babcfc.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/bb3fb38c-3a7e-4d0b-b920-b31b88d11f5a/image_0.png": "assets/walkthrough/bb3fb38c-3a7e-4d0b-b920-b31b88d11f5a.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/f6187c7e-2858-4553-b5bc-9b746d5bef0e/image_3.png": "assets/walkthrough/f6187c7e-2858-4553-b5bc-9b746d5bef0e.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/4a1f9b50-e595-4b3f-afb6-b9ce831dc5fb/guide-how-to-2b-5.png": "assets/walkthrough/4a1f9b50-e595-4b3f-afb6-b9ce831dc5fb.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/f64e0a22-515e-41bb-af3a-c93361c5631f/guide-how-to-2b-6.png": "assets/walkthrough/f64e0a22-515e-41bb-af3a-c93361c5631f.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/243f760d-f655-4247-8c43-a8b6ea39de69/guide-how-to-2b-2.png": "assets/walkthrough/243f760d-f655-4247-8c43-a8b6ea39de69.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/4989daba-35b5-4100-9227-7ea749c7f69e/guide-how-to-2b-9.png": "assets/walkthrough/4989daba-35b5-4100-9227-7ea749c7f69e.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/bd67ce85-1155-4bfd-9da7-6a7f4c9126d8/guide-how-to-2b-11.png": "assets/walkthrough/bd67ce85-1155-4bfd-9da7-6a7f4c9126d8.webp",
 "https://dev.epicgames.com/community/api/documentation/image/6e44536d-af86-4aae-a863-afec370143db?resizing_type=fit": "assets/walkthrough/6e44536d-af86-4aae-a863-afec370143db.webp",
 "https://dev.epicgames.com/community/api/documentation/image/02c05d7d-44db-4251-9485-16e852833735?resizing_type=fit": "assets/walkthrough/02c05d7d-44db-4251-9485-16e852833735.webp",
 "https://dev.epicgames.com/community/api/documentation/image/9cfde287-a6b8-4f77-9e9e-b97b81ebaf97?resizing_type=fit": "assets/walkthrough/9cfde287-a6b8-4f77-9e9e-b97b81ebaf97.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/bf146350-4103-4b5a-a33d-23b00ca8bc63/01-01_createwidgetblueprint.png": "assets/walkthrough/bf146350-4103-4b5a-a33d-23b00ca8bc63.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/ccc3bc02-5fd5-433d-b5a9-3fb4eae719e2/02-12_hudlayout.png": "assets/walkthrough/ccc3bc02-5fd5-433d-b5a9-3fb4eae719e2.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/aa8b31c0-d8ee-476f-8903-69ec242d8439/ue5_1-01-bpscript-create-widget.png": "assets/walkthrough/aa8b31c0-d8ee-476f-8903-69ec242d8439.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/8197a9d4-1212-445f-aedb-19379fb043d9/datarowtype.png": "assets/walkthrough/8197a9d4-1212-445f-aedb-19379fb043d9.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/7d4513c2-a311-451d-9d6d-5d85edcef6b3/datatableobject.png": "assets/walkthrough/7d4513c2-a311-451d-9d6d-5d85edcef6b3.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/69bc24a6-f990-4cfe-b45a-f1d1d899ea8f/basic-navmesh-visualize-a.png": "assets/walkthrough/69bc24a6-f990-4cfe-b45a-f1d1d899ea8f.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/762379df-8ac3-4f2a-8492-f39f9fa1e63c/3-perception-setup.png": "assets/walkthrough/762379df-8ac3-4f2a-8492-f39f9fa1e63c.webp",
 "https://dev.epicgames.com/community/api/documentation/image/8657b742-15a2-45ab-9eec-49a52a6e6cc3?resizing_type=fit": "assets/walkthrough/8657b742-15a2-45ab-9eec-49a52a6e6cc3.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/fccc3f17-4a64-4262-989e-dddb80d139e2/basic-npc-ai-moveto.png": "assets/walkthrough/fccc3f17-4a64-4262-989e-dddb80d139e2.webp",
 "https://dev.epicgames.com/community/api/documentation/image/de03dd81-9833-4668-8621-ceda028f0e8c?resizing_type=fit": "assets/walkthrough/de03dd81-9833-4668-8621-ceda028f0e8c.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/b0b1376f-9705-492e-b28d-6c8a372dd1e3/fulleventgraph.png": "assets/walkthrough/b0b1376f-9705-492e-b28d-6c8a372dd1e3.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/030886dc-1438-4576-82c7-968cbe74d00f/speed.png": "assets/walkthrough/030886dc-1438-4576-82c7-968cbe74d00f.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/1716bf87-cc24-4512-8b9f-4242b5dc6128/image_19.png": "assets/walkthrough/1716bf87-cc24-4512-8b9f-4242b5dc6128.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/85ec3324-7fcd-4767-8d6a-e075928e5301/state2.png": "assets/walkthrough/85ec3324-7fcd-4767-8d6a-e075928e5301.webp",
 "https://d1iv7db44yhgxn.cloudfront.net/documentation/images/091220b1-f2be-4e05-a733-d7975d2ece23/trans2.gif": "assets/walkthrough/091220b1-f2be-4e05-a733-d7975d2ece23.webp",
 "https://dev.epicgames.com/community/api/documentation/image/9cb4211d-8939-4820-8ac0-3f29b165c236?resizing_type=fit": "assets/walkthrough/9cb4211d-8939-4820-8ac0-3f29b165c236.webp",
 "https://dev.epicgames.com/community/api/documentation/image/12c6ce4e-c59f-444e-aceb-4abd63974088?resizing_type=fit": "assets/walkthrough/12c6ce4e-c59f-444e-aceb-4abd63974088.webp",
 "https://dev.epicgames.com/community/api/documentation/image/6ad33824-36b7-4399-9226-0e253c1da24c?resizing_type=fit": "assets/walkthrough/6ad33824-36b7-4399-9226-0e253c1da24c.webp",
 "https://dev.epicgames.com/community/api/documentation/image/6018129f-da31-4bdb-bb1b-648ce74d85a9?resizing_type=fit": "assets/walkthrough/6018129f-da31-4bdb-bb1b-648ce74d85a9.webp",
 "https://dev.epicgames.com/community/api/documentation/image/3ed5cfae-fbba-4242-9c3e-0425822b6f1b?resizing_type=fit": "assets/walkthrough/3ed5cfae-fbba-4242-9c3e-0425822b6f1b.webp",
 "https://dev.epicgames.com/community/api/documentation/image/a61fd7b1-acf5-42a3-959a-d3289f00a0c9?resizing_type=fit": "assets/walkthrough/a61fd7b1-acf5-42a3-959a-d3289f00a0c9.webp",
 "https://dev.epicgames.com/community/api/documentation/image/abc65efd-631f-40f7-bbea-1ca96c464af7?resizing_type=fit": "assets/walkthrough/abc65efd-631f-40f7-bbea-1ca96c464af7.webp",
 "https://dev.epicgames.com/community/api/documentation/image/003945dd-8c7a-456c-96a3-0d4cc475bc11?resizing_type=fit": "assets/walkthrough/003945dd-8c7a-456c-96a3-0d4cc475bc11.webp",
 "https://dev.epicgames.com/community/api/documentation/image/ad8d72a7-7401-4c23-a4f5-ebd4305532a7?resizing_type=fit": "assets/walkthrough/ad8d72a7-7401-4c23-a4f5-ebd4305532a7.webp"
}));
 const localImage=src=>local.get(src)||src;
 const cases={
  editor:[5,'Where will the cubes land?','Look down on the level. Change the Y positions, then turn the right cube.',[
   ['Same Y','Y = 0 for all','Same position','1 visible cube','All three cubes occupy the same space. Select them by name in the Outliner.'],
   ['Space them','−200, 0, 200','X = 0, Z = 50','3 separate cubes','Only Y changes. Compare the Location fields for all three cubes.'],
   ['Turn right cube','Cube_Right','Yaw = 45°','Centre stays put','Rotation turns the cube around its pivot. Its Y position is still 200.']
  ]],
  'actors-components':[5,'What moves with the beacon?','Move the beacon after changing how the light is attached.',[
   ['Attached light','Move Actor','Light attached','Both move','The mesh and light share the same moving root. Check the component tree.'],
   ['Separate light','Move Actor','Light left in level','Mesh moves alone','A separate, unattached light stays behind. Add the light inside BP_PracticeBeacon.']
  ]],
  'blueprint-classes':[7,'Which blocks change?','Compare editing one instance with changing its Blueprint class.',[
   ['Edit label A','Block_A','Set label to Exit','Exit · B · C','An instance override affects just the selected block.'],
   ['Add class light','BP_ColourBlock','Add Point Light','A · B · C light up','Compile the class. All three instances now include that component.']
  ]],
  events:[6,'Follow the execution wire','Change the last connection. Predict the order before you run the chain in Unreal.',[
   ['Connected','01 BeginPlay','02 Second','03 Third','Execution reaches all three Print String nodes.'],
   ['Break last wire','01 BeginPlay','02 Second','Stops after 02','The third node still exists, but no execution reaches it. Reconnect the white pins.']
  ]],
  variables:[5,'When does Health change?','Read the prints in execution order. Choose the starting value for this instance.',[
   ['Start at 100','Print 100','Set Health = 60','Print 60','The second Get reads the new value. The first print already happened.'],
   ['Start at 40','Print 40','Set Health = 60','Print 60','Set replaces the value. It can raise Health as well as lower it.']
  ]],
  branches:[4,'Which print will run?','Change Health. Pay particular attention to zero.',[
   ['100','Health = 100','100 ≤ 0 is false','Still alive','The False pin runs because Health is positive.'],
   ['0','Health = 0','0 ≤ 0 is true','Dead','The comparison includes equality. A strict less-than test would give the wrong result here.'],
   ['−10','Health = −10','−10 ≤ 0 is true','Dead','Negative Health also takes the True path. Testing only for zero would miss this case.']
  ]],
  functions:[6,'Reuse one function','Send different messages through the same ShowStatus function.',[
   ['BeginPlay','Ready','ShowStatus','Print Ready','The message enters through the function input.'],
   ['Second call','Door unlocked','ShowStatus','Print Door unlocked','The caller supplies new text. The function body stays the same.']
  ]],
  framework:[6,'Where should this value live?','Choose a responsibility in this single-player exercise.',[
   ['Current health','Character','Health','Resets on respawn','A fresh character gets its starting Health unless another system restores it.'],
   ['Win rule','GameMode','Check win condition','End the match','Keep the rule in one place so each player does not decide the result separately.'],
   ['Difficulty','GameInstance','Load another map','Keep difficulty','GameInstance survives the map change within the same session. Use a save file to keep a value after quitting.']
  ]],
  'references-casting':[5,'Can the switch find the lamp?','Send a command with and without an assigned TargetLamp.',[
   ['Switch off','TargetLamp','NewOn = false','Light off','The reference points to the placed lamp.'],
   ['Switch on','TargetLamp','NewOn = true','Light on','The target stays the same. The input changes.'],
   ['Clear target','None','No valid lamp','Call fails','Assign the placed lamp on the switch instance. A cast cannot find a missing object.']
  ]],
  'interfaces-dispatchers':[8,'Who hears the button?','Compare the direct call and the broadcast from the same button.',[
   ['Interact','Button','TargetActor','Door interacted','The interface message targets the door that implements Interact.'],
   ['No listeners','OnPressed','0 bindings','No response','The broadcast can run with no listeners.'],
   ['Two listeners','OnPressed','2 bindings','Light + sound','In this example a lamp and a sound effect each have a bound event. Both receive the broadcast.']
  ]],
  collision:[6,'When does the trigger fire?','Assume both components generate overlaps and the box overlaps the player.',[
   ['Enter','Outside','Cross into box','Begin Overlap','The new overlap triggers the entry message once.'],
   ['Stay inside','Inside','Still overlapping','No new entry','Remaining inside does not start another overlap.'],
   ['Leave','Inside','Cross out','End Overlap','Enter again to get a fresh Begin Overlap event.']
  ]],
  traces:[7,'Will the trace hit?','The trace travels 1,500 cm straight ahead. Assume there is only one wall.',[
   ['Wall at 900','900 cm','Blocks Visibility','Hit','Use Hit Actor on the True path. The wall is in range.'],
   ['Wall at 1800','1,800 cm','Beyond the end','Miss','The wall is 300 cm past the end. Inspect the debug line.'],
   ['Ignore channel','900 cm','Ignores Visibility','Miss','The wall is in range but does not block this channel. Check its collision response.']
  ]],
  timelines:[4,'Scrub the door swing','Move along a linear one-second track. Watch the door rotate around the hinge.',[
   ['Start','0 seconds','Alpha = 0','0°','The door starts at rotation A.'],
   ['Halfway','0.5 seconds','Alpha = 0.5','45°','Halfway between 0° and 90° is 45°. With easing, the midpoint in time can give a different Alpha.'],
   ['End','1 second','Alpha = 1','90°','The door reaches rotation B. If it spins around the centre, check its pivot.']
  ]],
  ui:[5,'Drive the health bar','Change CurrentHealth with MaxHealth fixed at 100.',[
   ['Full','100 ÷ 100','Percent = 1','100%','The widget expects a value between zero and one.'],
   ['Half','50 ÷ 100','Percent = 0.5','50%','Pass 0.5 to Set Percent. Passing 50 makes the bar look full.'],
   ['Empty','0 ÷ 100','Percent = 0','0%','Zero current health empties the bar. Check that MaxHealth is positive before dividing.']
  ]],
  savegame:[6,'What happens on the first run?','Check PlayerSlot for user 0 before trying to load a score.',[
   ['No save','Slot missing','False','Start at 0','Create a new save object when you need to store the first score.'],
   ['Saved 250','Slot exists','Load and cast','Read 250','This example saved 250. Read SavedScore from the successfully loaded BP_PlayerSave object.']
  ]],
  data:[6,'Read a row from DT_ItemData','Change Row Name. The same lookup returns different item properties.',[
   ['TrainingSword','TrainingSword','Row Found','25 damage','The Training Sword has a value of 100.'],
   ['HeavySword','HeavySword','Row Found','40 damage','The Heavy Sword has a value of 250.'],
   ['Typo','HeavySwrod','Row Not Found','Skip damage','Check the row key and handle the missing row before using its fields.']
  ]],
  ai:[7,'When should the patrol switch targets?','Follow a successful move or a failed attempt to reach Patrol_A.',[
   ['Moving','Patrol_A','Move in progress','Keep moving','Wait for a result. Calling Move To every frame can keep restarting the request.'],
   ['Success','On Success','Wait 2 seconds','Patrol_B','Start the next move after the wait.'],
   ['Failed','On Fail','Check navigation','Retry after a fix','Check that the pawn can reach the target on the navigation mesh.']
  ]],
  animation:[6,'Which pose should play?','Change speed and falling state. The ground rule uses Speed > 5.',[
   ['Speed 5','Grounded','5 > 5 is false','Idle','Equal to five is still idle.'],
   ['Speed 6','Grounded','6 > 5 is true','Run','The speed has crossed the threshold.'],
   ['Falling','IsInAir = true','Air transition','Jump / fall','The airborne rule takes priority in this example.']
  ]],
  practice:[5,'Should these nodes become a function?','Compare two pairs of node chains before tidying the graph.',[
   ['Same job','Two health bars','Same calculation','Extract function','Both need Current divided by Max. Pass the numbers in and return one ratio.'],
   ['Different jobs','Open door + heal','Different rules','Keep separate','Both might play a sound, but the gameplay rules change for different reasons.']
  ]],
  complexity:[4,'Can you tune the speed safely?','Change the normal speed from 600 to 700 and check what happens after sprinting.',[
   ['Repeated values','Start at 700','Restore literal 600','Mismatch','One hard-coded value was missed. Test both starting and stopping.'],
   ['Named variable','WalkSpeed = 700','Restore WalkSpeed','Back to 700','Both places read one setting. Compare the behaviour before and after the change.']
  ]],
  sprint:[6,'Test press and release','This example starts at 600. Your character reads its own speed at BeginPlay.',[
   ['At rest','BeginPlay','Store default','600 cm/s','This is the speed limit, even when the character is standing still.'],
   ['Hold Caps Lock','Triggered','SprintMovementSpeed','1,000 cm/s','The active input applies the sprint limit to Character Movement.'],
   ['Release','Completed','DefaultMovementSpeed','600 cm/s','Restore the stored value. If the character stays fast, check the Completed wire.']
  ]]
 };
 // These illustrations model the lesson values. No connection to a student's project.
 function picture(id,i){
  const svg=body=>'<svg class="wt-view" viewBox="0 0 320 94" aria-hidden="true">'+body+'</svg>';
  if(id==='editor')return svg([60,160,260].map((x,j)=>{
   const pos=i?x:160;
   return '<g transform="translate('+pos+',44)"><rect x="-23" y="-23" width="46" height="46" rx="2" fill="'+['#89bcff','#f6c179','#5ce8cf'][j]+'" transform="rotate('+(i===2&&j===2?45:0)+')"/><text y="45">'+(i?['Left','Centre','Right'][j]:j===2?'3 cubes here':'')+'</text></g>'
  }).join(''));
  if(id==='timelines')return svg('<path d="M122 12V80H190" stroke="#53657b" fill="none" stroke-dasharray="4 4"/><path d="M122 80h68" stroke="#60ead0" stroke-width="8" transform="rotate('+(-45*i)+' 122 80)"/><circle cx="122" cy="80" r="5" fill="white"/><text x="80" y="84">Hinge</text>');
  if(id==='branches')return svg('<g fill="none" stroke-width="3"><path d="M120 47H145V21H211" stroke="'+(i?'#60ead0':'#45556c')+'"/><path d="M120 47H145V73H211" stroke="'+(!i?'#60ead0':'#45556c')+'"/></g><text x="68" y="51">Health ≤ 0</text><text x="263" y="25" opacity="'+(i?1:.52)+'">True</text><text x="263" y="77" opacity="'+(!i?1:.52)+'">False</text>');
  if(id==='sprint')return '<div class="wt-meter" aria-hidden="true"><i style="width:'+[60,100,60][i]+'%"></i></div>';
  if(id==='traces')return svg('<text x="40" y="24">Camera</text><path d="M26 47H'+(i?246:158)+'" stroke="#60ead0" stroke-width="4"/><path d="M246 32V66" stroke="#fff" stroke-dasharray="3 3"/><rect x="'+(i===1?290:158)+'" y="16" width="10" height="55" fill="#ffc078" opacity="'+(i===2?.4:1)+'"/><text x="230" y="87">1,500 cm limit</text>');
  return '';
 }
 function demo(id,example){
  const [,title,description,choices]=example,box=document.createElement('div');
  box.className='wt-example';box.tabIndex=-1;box.setAttribute('role','group');box.setAttribute('aria-label',title);
  box.innerHTML='<span class="wt-label">Interactive example</span><h4></h4><p></p><div class="wt-options"></div><div class="wt-live" aria-live="polite" aria-atomic="true"></div>';
  box.querySelector('h4').textContent=title;box.querySelector('p').textContent=description;
  const options=box.querySelector('.wt-options'),live=box.querySelector('.wt-live');
  const rangeSpec={
   branches:['Health',-10,100,1,[100,0,-10]],
   ui:['CurrentHealth',0,100,1,[100,50,0]],
   timelines:['Time in seconds',0,1,0.01,[0,0.5,1]]
  }[id];
  let range;
  if(rangeSpec){
   const label=document.createElement('label');
   label.className='wt-range';
   label.innerHTML='<span></span><input type="range"><output></output>';
   label.querySelector('span').textContent=rangeSpec[0];
   range=label.querySelector('input');
   [,range.min,range.max,range.step]=rangeSpec;
   range.oninput=()=>render(rangeSpec[4].indexOf(+range.value),+range.value);
   options.after(label);
  }
  function render(i,value=rangeSpec?.[4][i]){
   let [,input,process,result,note]=choices[Math.max(i,0)];
   let visual=picture(id,i);
   if(range){
    range.value=value;
    range.nextElementSibling.textContent=value;
    if(id==='branches'){
     const dead=value<=0;
     input='Health = '+value;process=value+' ≤ 0 is '+dead;result=dead?'Dead':'Still alive';
     note=choices[dead?(value===0?1:2):0][4];visual=picture(id,dead?1:0);
    }else if(id==='ui'){
     input=value+' ÷ 100';process='Percent = '+value/100;result=value+'%';
     if(i<0)note='Divide the current value by MaxHealth before passing it to Set Percent.';
     visual='<div class="wt-meter" aria-hidden="true"><i style="width:'+value+'%"></i></div>';
    }else{
     input=value+' s';process='Alpha = '+value;result=Number((90*value).toFixed(1))+'°';
     if(i<0)note='For this linear track, multiply Alpha by the full 90° swing.';
     visual=picture(id,value*2);
    }
   }
   [...options.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
   live.innerHTML=visual+'<div class="wt-flow"><span></span><span></span><span></span></div><p></p>';
   live.querySelectorAll('.wt-flow span').forEach((s,n)=>s.textContent=[input,process,result][n]);
   live.querySelector('p').textContent=note;
  }
  choices.forEach(([label],i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=label;
   b.onclick=()=>render(i);options.append(b);
  });
  render(0);return box;
 }
 function read(){
  try{const data=JSON.parse(localStorage.getItem(key));if(data&&typeof data==='object'&&!Array.isArray(data))return data}catch{}
  return {};
 }
 function focus(el){
  el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:'instant'});
 }
 function mount(app,parts,steps,jump){
  const [area,id]=parts;
  if(!id||!['lesson','tutorial','modeling'].includes(area)||!steps.length)return;
  const page=parts.slice(0,area==='modeling'?3:2).join('/');
  const guide=steps[0].closest('.straight-through-guide');
  if(!guide||!steps.every(s=>guide.contains(s)))return;
  const saved=read()[page];
  const done=new Set(Array.isArray(saved)?saved.filter(n=>Number.isInteger(n)&&n>=0&&n<steps.length):[]);
  const check=app.querySelector(area==='lesson'?'#check':'#tutorial-proof');
  const example=(area==='lesson'||(area==='tutorial'&&id==='sprint'))&&Object.hasOwn(cases,id)?cases[id]:null;
  const panel=document.createElement('div');panel.className='wt-panel';
  panel.innerHTML='<div class="wt-top"><strong role="status"></strong><button type="button" class="wt-resume"></button></div><div class="wt-track"></div><div class="wt-tools"></div><small>Tick each step after testing it. These ticks stay in this browser. Finish the activity separately.</small>';
  guide.prepend(panel);
  const tools=panel.querySelector('.wt-tools'),resume=panel.querySelector('.wt-resume');
  if(jump)tools.append(jump);
  if(example&&steps[example[0]-1]){
   const box=demo(id,example);
   steps[example[0]-1].querySelector('.flow-check').before(box);
   const open=document.createElement('button');open.type='button';open.className='wt-open';
   open.textContent='Try the example · Step '+example[0];open.onclick=()=>focus(box);tools.append(open);
  }
  const track=panel.querySelector('.wt-track'),marks=[],ticks=[],nexts=[];
  const titles=steps.map(s=>s.querySelector('h3').textContent);
  let temporary=false;
  function draw(){
   const first=steps.findIndex((s,i)=>!done.has(i));
   panel.querySelector('strong').textContent=done.size+' of '+steps.length+' steps checked';
   resume.textContent=first>=0?'Continue at step '+(first+1):check?'Review your work':'Review steps';
   resume.onclick=()=>focus(first>=0?steps[first]:check||steps[0]);
   steps.forEach((s,i)=>{
    const ok=done.has(i),label='Step '+(i+1)+' · '+titles[i];
    s.classList.toggle('wt-done',ok);ticks[i].checked=ok;
    marks[i].textContent=ok?'✓':i+1;marks[i].classList.toggle('wt-done',ok);
    marks[i].setAttribute('aria-label',label+(ok?', checked':', unchecked'));marks[i].title=label;
    if(jump)jump.options[i+1].text=(ok?'✓ ':'')+(i+1)+'. '+titles[i];
    nexts[i].textContent=i+1<steps.length?'Next step →':first>=0&&first!==i?'Return to step '+(first+1):check?'Check my work →':'Review steps';
    nexts[i].onclick=()=>focus(steps[i+1]||(first!==i&&steps[first])||check||steps[0]);
   });
   if(temporary)panel.querySelector('small').textContent='Storage unavailable. These ticks will be lost when you leave this page.';
  }
  steps.forEach((s,i)=>{
   const mark=document.createElement('button');mark.type='button';mark.onclick=()=>focus(s);track.append(mark);marks.push(mark);
   const row=document.createElement('div');row.className='wt-row';
   row.innerHTML='<label><input type="checkbox"> Step '+(i+1)+' checked</label><button type="button" class="wt-prev">Previous</button><button type="button" class="wt-next"></button>';
   const tick=row.querySelector('input'),prev=row.querySelector('.wt-prev');
   ticks.push(tick);nexts.push(row.querySelector('.wt-next'));
   if(i)prev.onclick=()=>focus(steps[i-1]);else prev.remove();
   tick.onchange=()=>{
    if(tick.checked)done.add(i);else done.delete(i);
    const data=read();data[page]=[...done];
    try{localStorage.setItem(key,JSON.stringify(data));temporary=false}catch{temporary=true}
    draw();
   };
   s.querySelector('.flow-step-body').append(row);
  });
  draw();
 }
 return {mount,key,localImage};
})();
