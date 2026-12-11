window.D = window.D || {};
D.L = D.L || {};
D.cats = [
 {id:'greet', en:'Greetings', km:'ពាក្យស្វាគមន៍ និងគួរសម', w:[
  ['Hello','សួស្តី'],['Good morning','អរុណសួស្តី'],['Good evening','សាយ័ណ្ហសួស្តី'],['Goodbye','លាហើយ'],['Thank you','អរគុណ'],
  ['Sorry / Excuse me','សុំទោស'],['Yes','បាទ / ចាស'],['No','ទេ'],['Please','សូម'],['Nice to meet you','រីករាយដែលបានស្គាល់']]},
 {id:'num', en:'Numbers', km:'លេខ', w:[
  ['One','មួយ (១)'],['Two','ពីរ (២)'],['Three','បី (៣)'],['Four','បួន (៤)'],['Five','ប្រាំ (៥)'],
  ['Six','ប្រាំមួយ (៦)'],['Seven','ប្រាំពីរ (៧)'],['Eight','ប្រាំបី (៨)'],['Nine','ប្រាំបួន (៩)'],['Ten','ដប់ (១០)']]},
 {id:'family', en:'Family & people', km:'គ្រួសារ និងមនុស្ស', w:[
  ['Father','ឪពុក'],['Mother','ម្តាយ'],['Older brother','បងប្រុស'],['Older sister','បងស្រី'],['Younger brother','ប្អូនប្រុស'],
  ['Younger sister','ប្អូនស្រី'],['Husband','ប្តី'],['Wife','ប្រពន្ធ'],['Child','កូន'],['Friend','មិត្តភក្តិ']]},
 {id:'food', en:'Food & drink', km:'អាហារ និងភេសជ្ជៈ', w:[
  ['Water','ទឹក'],['Rice (cooked)','បាយ'],['Tea','តែ'],['Coffee','កាហ្វេ'],['Meat','សាច់'],
  ['Fish','ត្រី'],['Vegetables','បន្លែ'],['Fruit','ផ្លែឈើ'],['Delicious','ឆ្ងាញ់'],['Restaurant','ភោជនីយដ្ឋាន']]},
 {id:'time', en:'Time & days', km:'ពេលវេលា', w:[
  ['Today','ថ្ងៃនេះ'],['Tomorrow','ថ្ងៃស្អែក'],['Yesterday','ម្សិលមិញ'],['Now','ឥឡូវនេះ'],['Morning','ពេលព្រឹក'],
  ['Night','ពេលយប់'],['Week','សប្តាហ៍'],['Month','ខែ'],['Year','ឆ្នាំ'],['Time / hour','ពេលវេលា / ម៉ោង']]},
 {id:'place', en:'Places', km:'ទីកន្លែង', w:[
  ['House / home','ផ្ទះ'],['School','សាលារៀន'],['Hospital','មន្ទីរពេទ្យ'],['Market','ផ្សារ'],['Bank','ធនាគារ'],
  ['Station','ស្ថានីយ៍'],['Airport','អាកាសយានដ្ឋាន'],['Hotel','សណ្ឋាគារ'],['Toilet','បង្គន់'],['Company','ក្រុមហ៊ុន']]},
 {id:'verb', en:'Verbs', km:'កិរិយាសព្ទ', w:[
  ['To eat','ញ៉ាំ / ហូប'],['To drink','ផឹក'],['To go','ទៅ'],['To come','មក'],['To see / watch','មើល / ឃើញ'],
  ['To buy','ទិញ'],['To speak','និយាយ'],['To study','រៀន'],['To work','ធ្វើការ'],['To sleep','គេង']]},
 {id:'adj', en:'Adjectives', km:'គុណនាម', w:[
  ['Big','ធំ'],['Small','តូច'],['Good','ល្អ'],['Expensive','ថ្លៃ'],['Cheap','ថោក'],
  ['Hot (weather)','ក្តៅ'],['Cold','ត្រជាក់'],['New','ថ្មី'],['Old (things)','ចាស់'],['Beautiful','ស្អាត']]},
 {id:'ask', en:'Questions & directions', km:'សំណួរ និងទិសដៅ', w:[
  ['What','អ្វី'],['Who','នរណា'],['Where','នៅឯណា'],['When','ពេលណា'],['Why','ហេតុអ្វី'],
  ['How','យ៉ាងដូចម្តេច'],['How much','ប៉ុន្មាន'],['Left','ឆ្វេង'],['Right','ស្តាំ'],['Straight ahead','ត្រង់ទៅមុខ']]},
 {id:'biz', en:'Work & business', km:'ការងារ និងអាជីវកម្ម', w:[
  ['Money','លុយ / ប្រាក់'],['Price','តម្លៃ'],['Customer','អតិថិជន'],['Telephone','ទូរស័ព្ទ'],['Meeting','ការប្រជុំ'],
  ['Office','ការិយាល័យ'],['Contract','កិច្ចសន្យា'],['Salary','ប្រាក់ខែ'],['Business','អាជីវកម្ម'],['To sell','លក់']]}
];
D.conv = [
 {en:'Meeting someone', km:'ការជួបគ្នាលើកដំបូង', l:[
  ['Hello! Nice to meet you.','សួស្តី! រីករាយដែលបានស្គាល់។'],
  ['Nice to meet you too. What is your name?','រីករាយដែលបានស្គាល់ដែរ។ តើអ្នកឈ្មោះអ្វី?'],
  ['My name is Sophea. I am from Cambodia.','ខ្ញុំឈ្មោះសុភា។ ខ្ញុំមកពីប្រទេសកម្ពុជា។'],
  ['Really? What do you do?','មែនទេ? តើអ្នកធ្វើការអ្វី?'],
  ['I am a student. I am studying languages.','ខ្ញុំជានិស្សិត។ ខ្ញុំកំពុងរៀនភាសា។'],
  ["That's great! Let's be friends.",'ល្អណាស់! តោះធ្វើជាមិត្តភក្តិគ្នា។']]},
 {en:'At a restaurant', km:'នៅភោជនីយដ្ឋាន', l:[
  ['Welcome! How many people?','សូមស្វាគមន៍! ប៉ុន្មាននាក់?'],
  ['Two people, please.','ពីរនាក់ សូម។'],
  ['Here is the menu. What would you like to drink?','នេះជាម៉ឺនុយ។ តើចង់ផឹកអ្វីដែរ?'],
  ['Two coffees, please. And one fried rice.','សុំកាហ្វេពីរកែវ និងបាយឆាមួយចាន។'],
  ['Yes, please wait a moment.','បាទ សូមរង់ចាំបន្តិច។'],
  ['This is delicious! The bill, please.','ឆ្ងាញ់ណាស់! សុំគិតលុយផង។']]},
 {en:'Shopping', km:'ការទិញឥវ៉ាន់', l:[
  ['Excuse me, how much is this?','សុំទោស តើនេះថ្លៃប៉ុន្មាន?'],
  ['It is 20 dollars.','ម្ភៃដុល្លារ។'],
  ["That's a bit expensive. Can you make it cheaper?",'ថ្លៃបន្តិច។ អាចចុះថោកបានទេ?'],
  ['OK, 15 dollars.','បាន ដប់ប្រាំដុល្លារ។'],
  ['Do you have a bigger size?','មានទំហំធំជាងនេះទេ?'],
  ['Yes, we do. Here you are.','មាន។ នេះណា។']]},
 {en:'Asking directions', km:'ការសួរផ្លូវ', l:[
  ['Excuse me, where is the station?','សុំទោស តើស្ថានីយ៍នៅឯណា?'],
  ['Go straight and turn left.','ទៅត្រង់ ហើយបត់ឆ្វេង។'],
  ['Is it far from here?','វានៅឆ្ងាយពីទីនេះទេ?'],
  ["No, it's about five minutes on foot.",'ទេ ដើរប្រហែលប្រាំនាទី។'],
  ['Thank you very much.','អរគុណច្រើន។'],
  ["You're welcome.",'មិនអីទេ។']]},
 {en:'Hotel check-in', km:'ចុះឈ្មោះនៅសណ្ឋាគារ', l:[
  ['Hello, I have a reservation.','សួស្តី ខ្ញុំបានកក់បន្ទប់ទុក។'],
  ['May I have your name and passport, please?','សុំឈ្មោះ និងលិខិតឆ្លងដែនផង។'],
  ['Here you are.','នេះ សូមទទួល។'],
  ['Your room is 305. Breakfast is from 7 a.m.','បន្ទប់របស់អ្នកលេខ ៣០៥។ អាហារពេលព្រឹកចាប់ពីម៉ោង ៧ ព្រឹក។'],
  ['What time is check-out?','Check-out ម៉ោងប៉ុន្មាន?'],
  ['At 12 noon. Enjoy your stay.','ម៉ោង ១២ ថ្ងៃត្រង់។ សូមស្នាក់នៅដោយរីករាយ។']]},
 {en:'Making plans', km:'ការណាត់ជួបគ្នា', l:[
  ['Are you free tomorrow?','ថ្ងៃស្អែកអ្នកទំនេរទេ?'],
  ['Yes, I am free in the afternoon.','ទំនេរ ខ្ញុំទំនេរពេលរសៀល។'],
  ['Shall we go to the market together?','តោះទៅផ្សារជាមួយគ្នា?'],
  ['Sounds good! What time?','ល្អណាស់! ម៉ោងប៉ុន្មាន?'],
  ['How about 2 o\'clock?','ម៉ោងពីរ យ៉ាងម៉េចដែរ?'],
  ['OK. See you tomorrow!','យល់ព្រម។ ជួបគ្នាថ្ងៃស្អែក!']]}
];
