// Generated from: tests\features\search.feature
import { test } from "playwright-bdd";

test.describe('search Functionality', () => {

  test('To validate the search functionality without source and destination', async ({ Given, Then, And, page }) => { 
    await Given('user is on bus search page', null, { page }); 
    await And('user selects the date', null, { page }); 
    await And('user clicks on search button', null, { page }); 
    await Then('user will get an error message', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\search.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":26,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"Given user is on bus search page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":28,"keywordType":"Context","textWithKeyword":"And user selects the date","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":29,"keywordType":"Context","textWithKeyword":"And user clicks on search button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then user will get an error message","stepMatchArguments":[]}]},
]; // bdd-data-end