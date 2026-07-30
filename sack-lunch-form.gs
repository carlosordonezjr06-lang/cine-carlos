/**
 * SPROUTS CHULA VISTA — SACK LUNCH ORDER FORM BUILDER
 * ----------------------------------------------------
 * HOW TO USE (takes ~2 minutes):
 * 1. Go to https://script.google.com (signed into your Google account)
 * 2. Click "New project"
 * 3. Delete the starter code, paste this entire file
 * 4. Click the Save icon, then press "Run" (grant permissions when asked)
 * 5. Open the Execution Log — it prints your live form link
 * The form + a linked response Sheet will appear in your Google Drive.
 */

function createSackLunchForm() {
  var form = FormApp.create('Sprouts Sack Lunch Order — $5.99');
  form.setDescription(
    'Includes: Sandwich, Chips & Water — $5.99\n' +
    'Available 7:00 AM – 6:30 PM\n\n' +
    'Sandwiches may contain wheat, milk, egg or soy.\n' +
    'Vegetarian sandwich includes Avocado and Cheese.'
  );
  form.setCollectEmail(true);
  form.setLimitOneResponsePerUser(false);

  // --- Customer info ---
  form.addTextItem().setTitle('Full Name').setRequired(true);
  form.addTextItem().setTitle('Phone Number').setRequired(true);
  form.addTextItem().setTitle('Preferred Pickup Time (between 7:00 AM and 6:30 PM)').setRequired(true);

  // --- Order details ---
  form.addListItem()
    .setTitle('Quantity')
    .setChoiceValues(['1','2','3','4','5','6','7','8','9','10'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Select Sandwich')
    .setChoiceValues(['B.L.T','Chicken Salad','Ham','Roast Beef','Tuna Salad','Turkey','Vegetarian (includes Avocado & Cheese)'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Bread')
    .setChoiceValues(['Classic White','Multigrain','Rye','Sourdough','Sweet Wheat'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Condiments — check each item you want on your sandwich')
    .setChoiceValues(['Lettuce','Tomato','Purple Onions','Mayo','Mustard','Sub Dressing']);

  form.addMultipleChoiceItem()
    .setTitle('Protein (B.L.T only)')
    .setChoiceValues(['Bacon','No Bacon'])
    .setHelpText('Only applies if you selected the B.L.T');

  form.addCheckboxItem()
    .setTitle('Extras (added to your total)')
    .setChoiceValues([
      'Avocado — $1.00',
      'Extra Meat — $2.00',
      'Bacon — $2.00',
      'Hummus — $1.00'
    ])
    .setHelpText('Vegetarian sandwich: Avocado is already included.');

  form.addCheckboxItem()
    .setTitle('Cheese — $1.00 each')
    .setChoiceValues([
      'American Cheese',
      'Cheddar Cheese',
      'Provolone Cheese',
      'Swiss Cheese',
      'Pepper Jack'
    ])
    .setHelpText('Vegetarian sandwich: one cheese is already included.');

  form.addMultipleChoiceItem()
    .setTitle('Toast the sandwich?')
    .setChoiceValues(['Yes — Toasting $1.00 (taxable)','No']);

  form.addParagraphTextItem()
    .setTitle('Special instructions (optional)');

  // --- Link responses to a Google Sheet ---
  var ss = SpreadsheetApp.create('Sack Lunch Orders — Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('LIVE FORM (share this): ' + form.getPublishedUrl());
  Logger.log('EDIT FORM: ' + form.getEditUrl());
  Logger.log('RESPONSES SHEET: ' + ss.getUrl());
}
