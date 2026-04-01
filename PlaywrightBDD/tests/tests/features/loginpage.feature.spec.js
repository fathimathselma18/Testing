// Generated from: tests\features\loginpage.feature
import { test } from "playwright-bdd";

test.describe('login Functionality', () => {

  test('Login with valid credentials', async ({ Given, When, Then, And, page }) => { 
    await Given('User is on login page', null, { page }); 
    await When('User enters <username> and enter <password>', {"dataTable":{"rows":[{"cells":[{"value":"username"},{"value":"password"}]},{"cells":[{"value":"standard_user"},{"value":"secret_sauce"}]},{"cells":[{"value":"performance_glitch_user"},{"value":"secret_sauce"}]},{"cells":[{"value":"problem_user"},{"value":"secret_sauce"}]},{"cells":[{"value":"error_user"},{"value":"secret_sauce"}]},{"cells":[{"value":"visual_user"},{"value":"secret_sauce"}]}]}}, { page }); 
    await And('user clicks on login button', null, { page }); 
    await Then('user is logged in successfully', null, { page }); 
    await And('User is able to navigate to product page', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\loginpage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":39,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":40,"keywordType":"Context","textWithKeyword":"Given User is on login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When User enters <username> and enter <password>","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"And user clicks on login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then user is logged in successfully","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"And User is able to navigate to product page","stepMatchArguments":[]}]},
]; // bdd-data-end