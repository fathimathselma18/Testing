// Generated from: tests\features\search.feature
import { test } from "playwright-bdd";

test.describe('search Functionality', () => {

  test('To validate the search Functionality with valid source and destination', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on bus search page', null, { page }); 
    await When('user fills the source', null, { page }); 
    await And('user fills the destination', null, { page }); 
    await And('user selects the date', null, { page }); 
    await Then('user should be redirected to list of available bus', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\search.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user is on bus search page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user fills the source","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user fills the destination","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects the date","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user should be redirected to list of available bus","stepMatchArguments":[]}]},
]; // bdd-data-end