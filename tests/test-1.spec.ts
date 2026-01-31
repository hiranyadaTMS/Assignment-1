import { test, expect } from '@playwright/test';



//positive
test('Pos_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('aayuboovan');
  await page.getByText('ආයුබෝවන්');
});

test('Pos_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama pansal yanavaa.');
  await page.getByText('මම පන්සල් යනවා.');
});

test('Pos_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('poddak inna.');
  await page.getByText('පොඩ්ඩක් ඉන්න.');
});

test('Pos_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama gedhara yanna hadhanne , haebaeyi vaessa nisaa dhaenma yanne naee');
  await page.getByText('මම ගෙදර යන්න හදන්නෙ , හැබැයි වැස්ස නිසා දැන්ම යන්නෙ නෑ.');
});

test('Pos_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oyaa enavaa nam mama gate eka laga innam , naeththam mata maesej ekak dhaanna.');
  await page.getByText('ඔයා එනවා නම් මම gate එක ලග ඉන්නම් , නැත්තම් මට මැසෙජ් එකක් දාන්න.');
});

test('Pos_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNaakaralaa ee details tika check karalaa mata kiyanna puluvandha?');
  await page.getByText('කරුණාකරලා ඒ details ටික check කරලා මට කියන්න පුලුවන්ද?');
});

test('Pos_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Adoo, tikak ikman karapan ; api yanna hadhanne bus stop ekata.');
  await page.getByText('අඩෝ, ටිකක් ඉක්මන් කරපන් ; අපි යන්න හදන්නෙ bus stop එකට.');
});

test('Pos_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('WIFI on karalaa Zoom meeting ekata joyin venna ; Link eka email ekee aethi.');
  await page.getByText('WIFI on කරලා Zoom meeting එකට ජොයින් වෙන්න ; Link එක email එකේ ඇති.');
});

test('Pos_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama adha udhee market ekata giyaa, passe gedhara aevilla tikak rest karaa.');
  await page.getByText('අද උදේ මම market එකට ගියා, පස්සෙ ගෙදර ඇවිල්ල ටිකක් rest කරා.');
});

test('Pos_Fun_0010 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama kiyannam, oyaa ahanna ; api okkoma passe decide karamu.');
  await page.getByText('මම කියන්නම් , ඔයා අහන්න ; අපි ඔක්කොම පස්සෙ decide කරමු.');
});

test('Pos_Fun_0011 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata epaa.');
  await page.getByText('මට එපා.');
});

test('Pos_Fun_0012 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Api heta yamu.');
  await page.getByText('අපි හෙට යමු.');
});

test('Pos_Fun_0013 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Lamayi enavaa.');
  await page.getByText('ළමයි එනවා.');
});

test('Pos_Fun_0014 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Hari hari , yamu.');
  await page.getByText('හරි හරි , යමු.');
});

test('Pos_Fun_0015 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama ennam.');
  await page.getByText('මම එන්නම්.');
});

test('Pos_Fun_0016 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('eeka hari.');
  await page.getByText('ඒක හරි.');
});

test('Pos_Fun_0017 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Please enna.');
  await page.getByText('Please එන්න.');
});

test('Pos_Fun_0018 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('tikak inna.');
  await page.getByText('ටිකක් ඉන්න.');
});

test('Pos_Fun_0019 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Mama class ekata gihin enakota, oyaa call ekak dhunna nisaa mama aavaa.');
  await page.getByText('මම class එකට ගිහින් එනකොට, ඔයා call එකක් දුන්න නිසා මම ආවා.');
});

test('Pos_Fun_0020 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Oyaa hariyata kiyanna; naeththam mama thava paarak ahannam, mata clear nae');
  await page.getByText('ඔයා හරියට කියන්න; නැත්තම් මම තව පාරක් අහන්නම්. මට clear නෑ.');
});

test('Pos_Fun_0021 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karuNakaralaa enna.');
  await page.getByText('කරුණකරලා එන්න.');
});

test('Pos_Fun_0022 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('parissamen yanna.');
  await page.getByText('පරිස්සමෙන් යන්න.');
});

test('Pos_Fun_0023 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Google map balalaa paara select karaganna;traffic thiyenawaa nam wena route ekak ganna.');
  await page.getByText('Google map බලලා පාර select කරගන්න; traffic තියෙනවානම් වෙන route එකක් ගන්න.');
});

test('Pos_Fun_0024 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Heta api trip ekak yanna plan karaa, haebaeyi adha vahinna vageyi. mama kalin ticket book karaa, dhaen details tika check karanavaa. oyaa ready unoth api 7.00 am venakota yamu, naeththam api next week ekata plan eka maaru karamu.');
  await page.getByText('හෙට අපි trip එකක් යන්න plan කරා, හැබැයි අද වහින්න වගෙයි. මම කලින් ticket book කරා, දැන් details ටික check කරනවා. ඔයා ready උනොත් අපි 7.00 am වෙනකොට යමු, නැත්තම් අපි next week එකට plan එක මාරු කරමු.');
});

// Negative
test('Neg_Fun_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mamaeliyatayanavaa');
  await page.getByText('මම එලියට යනවා');
});


test('Neg_Fun_0002 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('MaMa daN gEDhaRa YaNaWa, HaBaYi eKa MaTa AyE Enna  WeNne nA.');
  await page.getByText('මම දැන් ගෙදර යනවා, හැබැයි මට ආයේ එන්න වෙන්නෙ නැ.');
});


test('Neg_Fun_0003 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mata mail ekk danna. magee mail eka meeka: sadac123@gmail.com');
  await page.getByText('email should remain unchanged');
});


test('Neg_Fun_0004 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mn gdhra ynw 2day, bt 9x7 klm nisa okkoma wenas wenw; hriyt trnn na');
  await page.getByText('Sinhala output becomes incorrect/meaningless');
});


test('Neg_Fun_0005 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('Mama 4n ekak gaththa');
  await page.getByText('Output becomes meaningless because numbers replace letters');
});

test('Neg_Fun_0006 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mn gedr ynw ane');
  await page.getByText('Output becomes incorrect');
});

test('Neg_Fun_0007 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('mama g#dr y*nw');
  await page.getByText('Output becomes incorrect/meaningless due to symbol injection.');
});

test('Neg_Fun_0008 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('oya 3na enawada?');
  await page.getByText('Output becomes not meaningful');
});

test('Neg_Fun_0009 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('THAATHTHA');
  await page.getByText('තාත්තා');
});

test('Neg_Fun_0010 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('api y@mu dn, ok?');
  await page.getByText('Output becomes not meaningful');
});

test('Pov_UI_0001 - Standard Singlish to Sinhala conversion is accurate.', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.getByRole('textbox', { name: 'Input Your Singlish Text Here.' }).fill('karunaakaralaa ee details tika check karalaa mata ewanna.');
  await page.getByText('කරුණාකරලා ඒ details ටික check කරලා මට එවන්න.');
});