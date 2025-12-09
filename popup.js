      // div.fb-dash-form-element[data-test-form-element] label[for^="single-typeahead-entity-form-component"]
  //     <div id="single-typeahead-entity-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-3788477971-9054483911573926553-city-HOME-CITY-ta" class="search-basic-typeahead search-vertical-typeahead">
  // <!---->        
      
  //     <input id="single-typeahead-entity-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-3788477971-9054483911573926553-city-HOME-CITY" required="" role="combobox" aria-autocomplete="list" aria-activedescendant="" aria-expanded="false" type="text" aria-describedby="single-typeahead-entity-form-component-formElement-urn-li-jobs-applyformcommon-easyApplyFormElement-3788477971-9054483911573926553-city-HOME-CITY-error">
    
  // <!---->  
  //     </div>

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('clickButton').addEventListener('click', () => {
    console.log("clicked");
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        function: clickButtonOnPage
      });
    });
  });
});


document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('removeOldButton').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        function: removeOldJobs
      });
    });
  });
});

async function removeOldJobs() {
  function removeAppliedJobs() {
    return new Promise((resolve) => {
      var jobsResultsList = document.querySelector('div.jobs-search-results-list');
      if (jobsResultsList) {
        var liJobList = document.querySelectorAll('li.jobs-search-results__list-item');
        if (liJobList){
          for (const liJobCard of liJobList) {
            var jobCardStatus = liJobCard.querySelector('ul.job-card-list__footer-wrapper li.job-card-container__footer-job-state');
            if (jobCardStatus) {
              var jobCardStatusText = jobCardStatus.textContent.trim();
              if (jobCardStatusText === 'Applied') {
                liJobCard.remove();
              }
            }
          }
        }
      }
      resolve();
    });
  }
  
  function removeDismissedJobs() {
    return new Promise((resolve) => {
      var lijobList = document.querySelectorAll('li.jobs-search-results__list-item');
      for (const lijob of lijobList) {
        if (lijob.querySelector('div.job-card-container--clickable.job-card-list--is-dismissed')){
          lijob.remove();
        }
      }
      resolve();
    });
  }
  
  await removeAppliedJobs();
  await removeDismissedJobs();
}

function clickButtonOnPage() {
  async function clickAndWait(buttonSelector, waitTime) {
    console.log("click_and_wait")
      var button = document.querySelector(buttonSelector);
      if (button) {
        button.dispatchEvent(new Event('click', { bubbles: true })); // Trigger the click event and allow it to bubble up the DOM
        await delay(waitTime)
      } else {
        console.log(`Button '${buttonSelector}' not found`);
        reject(new Error(`Button '${buttonSelector}' not found`)); // Reject the promise if the button is not found
      }
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }


  async function pressWithRetry(selector, delayTime = 500, waitTime = 3000) {
    return new Promise((resolve) => {
      let attempts = 0;
      const maxAttempts = 16;

      const intervalId = setInterval(async () => {
        var button = document.querySelector(selector);
        if (button) {
          button.click();
          button.dispatchEvent(new Event('click', { bubbles: true })); // Trigger the click event and allow it to bubble up the DOM
          clearInterval(intervalId); // Stop checking once the button is found and clicked
          await delay(waitTime);
        } else {
          attempts++;
          if (attempts >= maxAttempts) {
            clearInterval(intervalId); // Stop checking after 16 unsuccessful attempts
          }
        }
      }, delayTime); // Check every 500 milliseconds
      resolve();
    });
  }

  function uncheckCheckbox(checkboxSelector) {
    return new Promise((resolve) => {
      var checkbox = document.querySelector(checkboxSelector);
      if (checkbox) {
        checkbox.checked = false;
        checkbox.dispatchEvent(new Event('change', { bubbles: true })); // Trigger the change event and allow it to bubble up the DOM
      } else {
        console.log(`Checkbox '${checkboxSelector}' not found`);
      }
      resolve();
    });
  }




  function removeAppliedJobs() {
    return new Promise((resolve) => {
      var jobsResultsList = document.querySelector('div.jobs-search-results-list');
      if (jobsResultsList) {
        var liJobList = document.querySelectorAll('li.jobs-search-results__list-item');
        if (liJobList){
          for (const liJobCard of liJobList) {
            var jobCardStatus = liJobCard.querySelector('ul.job-card-list__footer-wrapper li.job-card-container__footer-job-state');
            if (jobCardStatus) {
              var jobCardStatusText = jobCardStatus.textContent.trim();
              if (jobCardStatusText === 'Applied') {
                liJobCard.remove();
              }
            }
          }
        }
      }
      resolve();
    });
  }

  function removeDismissedJobs() {
    return new Promise((resolve) => {
      var lijobList = document.querySelectorAll('li.jobs-search-results__list-item');
      for (const lijob of lijobList) {
        if (lijob.querySelector('div.job-card-container--clickable.job-card-list--is-dismissed')){
          lijob.remove();
        }
      }
      resolve();
    });
  }

  function dismissJobsApplied(){
    return new Promise((resolve) => {
      var jobsList = document.querySelector('div.fpYGqtMYxCyQBVFIoNdjbpplGxJvKuxNhw');
      if (jobsList) {
        var jobCards = jobsList.querySelectorAll('div.job-card-container--clickable');
        if (jobCards) {
          for (const jobCard of jobCards) {
            var jobCardStatus = jobCard.querySelector('ul.job-card-list__footer-wrapper li.job-card-container__footer-job-state');
            if (jobCardStatus) {
              var jobCardStatusText = jobCardStatus.textContent.trim();
              if (jobCardStatusText === 'Applied') {
                var dismissButton = jobCard.querySelector('button[aria-label="Dismiss job"]');
                if (dismissButton) {
                  dismissButton.click();
                }
              }
            }
          }
        }
      }
      resolve();
    });
  }
  async function processQuestions(selector) {
    const questionDivs = document.querySelectorAll(selector);
    if (!questionDivs) {
      console.log('No questions found');
      return;
    }
    for (const questionDiv of questionDivs) {
      try {
        await extractQuestion(questionDiv);
      } catch (error) {
        console.error('Error processing question:', error);
        break;
      }
    }
  }
  // return new Promise((resolve) => {
    // var questionDivs = document.querySelectorAll('div.jobs-easy-apply-form-section__grouping');
    // questionDivs.forEach(async function (questionDiv) {
  
  async function extractQuestion(questionDiv) {
    // handles text input questions
    // handles text input questions
var textInputElements = questionDiv.querySelectorAll('div.fb-dash-form-element[data-test-form-element] label[for^="single-line-text-form-component"], div.fb-dash-form-element[data-test-form-element] label[for^="single-typeahead-entity-form-component"], div.fb-dash-form-element[data-test-form-element] label[for^="multiline-text-form-component-formElement"]');
if (textInputElements) {
  for (const input of textInputElements){
    var labelFor = input.getAttribute("for")
    var labelText = input.textContent.trim();
    var isTypeahead = labelFor.includes("typeahead");
    if (isTypeahead){
      var labelLength = labelText.length;
      labelText = labelText.substring(0, Math.floor(labelLength / 2)).trim();
    }
    console.log('Text Input Question:', labelText);
    var inputBox = document.getElementById(labelFor);
    if (inputBox) {
      var inputValue = inputBox.value;
      console.log(inputValue);
      if (inputValue === '' || inputValue === null) {
        // Check if the answer has been saved before
        var savedAnswer = localStorage.getItem(`text_${labelText}`);
        if (savedAnswer) {
          inputBox.value = savedAnswer;
          // Trigger input event to simulate user input
          var inputEvent = new Event('input', { bubbles: true });
          inputBox.dispatchEvent(inputEvent);
          
          // If it's a typeahead (city field), wait for dropdown and click first option
          if (isTypeahead) {
            await new Promise((resolve) => {
              setTimeout(async () => {
                // Wait for the dropdown to appear
                var maxAttempts = 20;
                var attempts = 0;
                var dropdownFound = false;
                
                while (attempts < maxAttempts && !dropdownFound) {
                  var dropdown = inputBox.parentElement.querySelector('div[role="listbox"], ul[role="listbox"]');
                  if (dropdown) {
                    var firstOption = dropdown.querySelector('div[role="option"], li[role="option"]');
                    if (firstOption) {
                      firstOption.click();
                      dropdownFound = true;
                      console.log('Clicked first typeahead option');
                    }
                  }
                  if (!dropdownFound) {
                    await new Promise(r => setTimeout(r, 200));
                    attempts++;
                  }
                }
                resolve();
              }, 500);
            });
          }
        } else {
          console.log("welcome")
          await new Promise((resolve) => {
            setTimeout(() => {
              var newInputValue = prompt('Please enter a value:\n' + labelText);
              inputBox.value = newInputValue;
              // Trigger input event to simulate user input
              var inputEvent = new Event('input', { bubbles: true });
              inputBox.dispatchEvent(inputEvent);
              // Save the answer for future use
              localStorage.setItem(`text_${labelText}`, newInputValue);
              
              // If it's a typeahead, handle dropdown
              if (isTypeahead) {
                setTimeout(async () => {
                  var maxAttempts = 20;
                  var attempts = 0;
                  var dropdownFound = false;
                  
                  while (attempts < maxAttempts && !dropdownFound) {
                    var dropdown = inputBox.parentElement.querySelector('div[role="listbox"], ul[role="listbox"]');
                    if (dropdown) {
                      var firstOption = dropdown.querySelector('div[role="option"], li[role="option"]');
                      if (firstOption) {
                        firstOption.click();
                        dropdownFound = true;
                      }
                    }
                    if (!dropdownFound) {
                      await new Promise(r => setTimeout(r, 200));
                      attempts++;
                    }
                  }
                  resolve();
                }, 500);
              } else {
                resolve();
              }
            }, 0);
          });
        }
      }
    }
    console.log('Current Value:', inputBox.value);
  }
}
    
    // handles radio questions
    var radio_fieldsets = questionDiv.querySelectorAll('fieldset[id^=radio-button-form-component-formElement]');
    if (radio_fieldsets) {
      for (const fieldset of radio_fieldsets){
        var legendElement = fieldset.querySelector('legend span[aria-hidden="true"]');
      if (legendElement) {
        var textContent = legendElement.textContent.trim();
      } else if (fieldset.parentElement.parentElement.parentElement.children[1].classList.contains('inline-block', 't-14', 't-bold', 'mt4')) {
        console.log('Inside of fieldset with ')
        var spanChildren = Array.from(fieldset.parentElement.parentElement.parentElement.children).slice(1, 3);
        var textContent = spanChildren.map(function (span) {
          return span.textContent.trim();
        }).join('\n');
      }
      console.log('Radio Question:', textContent);
      var inputElements = fieldset.querySelectorAll('input[data-test-text-selectable-option__input]');
      var isAnyInputSelected = false;
      inputElements.forEach(function (input) {
        console.log(textContent + "\noption: ", input.getAttribute('data-test-text-selectable-option__input'));
        if (input.checked) {
          isAnyInputSelected = true;
        }
      });

      if (!isAnyInputSelected) {
        // Check if the answer has been saved before
        var savedAnswer = localStorage.getItem(`radio_${textContent}`);
        if (savedAnswer) {
          inputElements.forEach(function (input) {
            if (input.getAttribute('data-test-text-selectable-option__input') === savedAnswer) {
              input.checked = true;
              var changeEvent = new Event('change', { bubbles: true });
              input.parentElement.children[0].dispatchEvent(changeEvent);
            }
          });
        } else {
          var options = [];
          inputElements.forEach(function (input) {
            options.push(input.getAttribute('data-test-text-selectable-option__input'));
          });
          // Create popup.html with question and options
          var popupHTML = `
            <h3>${textContent}</h3>
            <ul>
              ${options.map(option => `
                <li>
                  <div style="border: 1px solid black; padding: 5px; margin-bottom: 5px;">
                    <label>
                      <input type="radio" name="${textContent}" value="${option}" />
                      ${option}
                    </label>
                  </div>
                </li>
              `).join('')}
            </ul>
          `;
          // Open the popup.html in a new window
          var popupWindow = window.open('', '', 'width=400,height=300');
          popupWindow.document.write(popupHTML);

          // Add event listener to handle option selection
          await new Promise((resolve) => {
            popupWindow.document.addEventListener('click', function (event) {
              var selectedInput = event.target.closest('input[type="radio"]');
              if (selectedInput) {
                var selectedOption = selectedInput.value;
                inputElements.forEach(function (input) {
                  if (input.getAttribute('data-test-text-selectable-option__input') === selectedOption) {
                    input.checked = true;
                    var changeEvent = new Event('change', { bubbles: true });
                    input.parentElement.children[0].dispatchEvent(changeEvent);
                  }
                });
                // Close the popup window after handling selection
                popupWindow.close();
                // Save the answer for future use
                localStorage.setItem(`radio_${textContent}`, selectedOption);
                resolve();
              }
            });
          });
        }
      }
      }
      
    }
    var checkbox_fieldsets = questionDiv.querySelectorAll('fieldset[id^=checkbox-form-component-formElement]');
    if (checkbox_fieldsets.length > 0) {
      for (const fieldset of checkbox_fieldsets) {
        // Try to get the question label
        var legendElement = fieldset.querySelector("legend span[aria-hidden='true']");
        var checkboxLabel = legendElement ? legendElement.textContent.trim() : '';

        // Fallback if legend missing
        if (!checkboxLabel) {
          var labelElement = fieldset.querySelector("label[for^='urn:li:fsd_formElement']");
          if (labelElement) checkboxLabel = labelElement.textContent.trim();
        }

        if (!checkboxLabel) continue;
        console.log('Checkbox Question:', checkboxLabel);

        // Grab all checkboxes inside
        var checkboxOptions = Array.from(fieldset.querySelectorAll("input.fb-form-element__checkbox"));
        
        // Check if this is a single checkbox (like "I currently work here")
        var isSingleCheckbox = checkboxOptions.length === 1;
        
        if (isSingleCheckbox) {
          // Handle single checkbox - just ask Yes/No
          var checkboxInput = checkboxOptions[0];
          
          if (!checkboxInput.checked) {
            var savedAnswer = localStorage.getItem(`checkbox_${checkboxLabel}`);
            
            if (savedAnswer === 'yes') {
              checkboxInput.checked = true;
              checkboxInput.dispatchEvent(new Event('change', { bubbles: true }));
              console.log(`✔ Checked "${checkboxLabel}"`);
            } else if (!savedAnswer) {
              // Ask user Yes/No
              var popupHTML = `
                <div style="padding: 20px; font-family: Arial, sans-serif;">
                  <h3 style="margin-bottom: 20px;">${checkboxLabel}</h3>
                  <div style="display: flex; gap: 10px;">
                    <button id="yesBtn" style="padding: 10px 20px; cursor: pointer; background-color: #0073b1; color: white; border: none; border-radius: 4px;">Yes</button>
                    <button id="noBtn" style="padding: 10px 20px; cursor: pointer; background-color: #666; color: white; border: none; border-radius: 4px;">No</button>
                  </div>
                </div>
              `;
              
              var popupWindow = window.open('', '', 'width=400,height=200');
              popupWindow.document.write(popupHTML);
              
              await new Promise((resolve) => {
                popupWindow.document.getElementById('yesBtn').addEventListener('click', function() {
                  checkboxInput.checked = true;
                  checkboxInput.dispatchEvent(new Event('change', { bubbles: true }));
                  localStorage.setItem(`checkbox_${checkboxLabel}`, 'yes');
                  popupWindow.close();
                  resolve();
                });
                
                popupWindow.document.getElementById('noBtn').addEventListener('click', function() {
                  localStorage.setItem(`checkbox_${checkboxLabel}`, 'no');
                  popupWindow.close();
                  resolve();
                });
              });
            }
          }
        } else {
          // Handle multiple checkboxes - show all options
          var optionLabels = checkboxOptions.map(input => {
            var label = fieldset.querySelector(`label[for='${input.id}']`);
            return label ? label.textContent.trim() : '';
          });

          var savedAnswer = localStorage.getItem(`checkbox_${checkboxLabel}`);
          var answer = savedAnswer;

          if (!savedAnswer) {
            var popupHTML = `
              <div style="padding: 20px; font-family: Arial, sans-serif;">
                <h3 style="margin-bottom: 20px;">${checkboxLabel}</h3>
                <div style="display: flex; flex-direction: column; gap: 10px;">
                  ${optionLabels.map((opt, idx) => `
                    <button class="optBtn" data-index="${idx}" data-answer="${opt}" 
                      style="padding: 10px 20px; cursor: pointer; background-color: #0073b1; color: white; border: none; border-radius: 4px; text-align: left;">
                      ${opt}
                    </button>
                  `).join('')}
                </div>
              </div>
            `;

            var popupWindow = window.open('', '', 'width=500,height=400');
            popupWindow.document.write(popupHTML);

            answer = await new Promise((resolve) => {
              popupWindow.document.querySelectorAll('.optBtn').forEach(btn => {
                btn.addEventListener('click', function() {
                  var chosen = this.getAttribute('data-answer');
                  var chosenIndex = parseInt(this.getAttribute('data-index'));
                  localStorage.setItem(`checkbox_${checkboxLabel}`, chosen);
                  localStorage.setItem(`checkbox_${checkboxLabel}_index`, chosenIndex);
                  popupWindow.close();
                  resolve({ answer: chosen, index: chosenIndex });
                });
              });
            });
          } else {
            var savedIndex = parseInt(localStorage.getItem(`checkbox_${checkboxLabel}_index`));
            answer = { answer: savedAnswer, index: savedIndex };
          }

          // Apply the chosen option
          if (answer && typeof answer === 'object' && answer.index !== undefined) {
            var chosenInput = checkboxOptions[answer.index];
            if (chosenInput && !chosenInput.checked) {
              chosenInput.checked = true;
              chosenInput.dispatchEvent(new Event('change', { bubbles: true }));
              console.log(`✔ Checked option "${answer.answer}" for "${checkboxLabel}"`);
            }
          }
        }
      }
    }

    // handles dropdown questions
    // handles dropdown questions
var dropdownLabels = questionDiv.querySelectorAll('.fb-dash-form-element[data-test-form-element] label[for^="text-entity-list-form-component"]');

for (const label of dropdownLabels) {
  var labelText = label.textContent.trim();
  var labelFor = label.getAttribute("for");
  console.log(labelText);
  var splitIndex = Math.floor(labelText.length / 2);
  labelText = labelText.substring(0, splitIndex).trim();
  console.log('Dropdown Question:', labelText);
  
  var multipleChoiceSelector = document.getElementById(labelFor);
  if (multipleChoiceSelector) {
    console.log("multipleChoiceSelector");
    var selectedOption = multipleChoiceSelector.value.toLowerCase();
    
    if (selectedOption === 'select an option' || selectedOption === '') {
      // Check if the answer has been saved before
      console.log("selectOption");
      var savedAnswer = localStorage.getItem(`dropdown_${labelText}`);
      
      if (savedAnswer) {
        multipleChoiceSelector.value = savedAnswer;
        // Trigger change event on the original select element
        console.log(savedAnswer);
        var changeEvent = new Event('change');
        multipleChoiceSelector.dispatchEvent(changeEvent);
      } else {
        // Get options BEFORE opening popup
        console.log("else multiple options");
        var multipleChoiceOptions = multipleChoiceSelector.querySelectorAll('option');
        var options = [];
        multipleChoiceOptions.forEach(function (multipleChoiceOption) {
          var multipleChoiceOptionText = multipleChoiceOption.textContent.trim();
          if (multipleChoiceOptionText.toLowerCase() !== 'select an option' && multipleChoiceOptionText !== '') {
            options.push(multipleChoiceOptionText);
          }
        });
        
        // Create popup.html with question and options
        var popupHTML = `
          <h3>${labelText}</h3>
          <ul>
            ${options.map(option => `
              <li>
                <div style="border: 1px solid black; padding: 5px; margin-bottom: 5px; cursor: pointer;" data-option="${option}">
                  <label style="cursor: pointer;">
                    <input type="radio" name="${labelText}" value="${option}" />
                    ${option}
                  </label>
                </div>
              </li>
            `).join('')}
          </ul>
        `;
        
        // Open the popup.html in a new window
        // var popupWindow = window.open('', '', 'width=400,height=300');
        // popupWindow.document.write(popupHTML);
        
        // Store reference to the selector for this iteration
        const currentSelector = multipleChoiceSelector;
        const currentLabelText = labelText;

        // Add event listener to handle option selection
        await new Promise((resolve) => {
          console.log("promis dropdown");
          var popupWindow = window.open('', '', 'width=400,height=300');
          popupWindow.document.write(popupHTML);
          popupWindow.document.addEventListener('click', function (event) {
            var selectedDiv = event.target.closest('div[data-option]');
            if (selectedDiv) {
              var selectedInput = selectedDiv.querySelector('input[type="radio"]');
              if (selectedInput) {
                var selectedOption = selectedInput.value;
                currentSelector.value = selectedOption;
                
                // Trigger change event on the original select element
                var changeEvent = new Event('change', { bubbles: true });
                currentSelector.dispatchEvent(changeEvent);
                
                // Save the answer for future use
                localStorage.setItem(`dropdown_${currentLabelText}`, selectedOption);
                
                // Close the popup window after handling selection
                popupWindow.close();
                resolve();
              }
            }
          });
        });
      }
    }
  }
}
  var dropdown_fieldsets = questionDiv.querySelectorAll("fieldset[class^='fb-date-range__date-select']");
if (dropdown_fieldsets) {
  // Check if there's a "currently work here" checkbox
  var currentlyWorkingCheckbox = questionDiv.querySelector('input.fb-form-element__checkbox[data-test-text-selectable-option__input="I currently work here"]');
  var isCurrentlyWorking = currentlyWorkingCheckbox && currentlyWorkingCheckbox.checked;
  
  for (const fieldset of dropdown_fieldsets) {
    // Skip "To" date fieldset if currently working
    var isEndDate = fieldset.hasAttribute('data-test-date-dropdown') && 
                    fieldset.getAttribute('data-test-date-dropdown') === 'end';
    
    if (isEndDate && isCurrentlyWorking) {
      console.log('Skipping "To" date because currently working here');
      continue; // Skip this fieldset
    }
    
    var legendSpan = fieldset.querySelector("legend span[class^='fb-dash-form-element']");
    if (!legendSpan) continue;

    var date_label = legendSpan.textContent.trim();
    var selects = fieldset.querySelectorAll("select");

    if (selects.length === 2) {
      var monthSelect = selects[0];
      var yearSelect = selects[1];

      var savedMonth = localStorage.getItem(`dropdown_${date_label}_month`);
      var savedYear = localStorage.getItem(`dropdown_${date_label}_year`);

      if (savedMonth && savedYear) {
        monthSelect.value = savedMonth;
        yearSelect.value = savedYear;

        monthSelect.dispatchEvent(new Event('change', { bubbles: true }));
        yearSelect.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        // Get options
        var monthOptions = [...monthSelect.querySelectorAll('option')].map(o => o.textContent.trim()).filter(o => o && o.toLowerCase() !== 'month');
        var yearOptions = [...yearSelect.querySelectorAll('option')].map(o => o.textContent.trim()).filter(o => o && o.toLowerCase() !== 'year');

        var popupHTML = `
          <h3>${date_label}</h3>
          <h4>Select Month</h4>
          <ul>
            ${monthOptions.map(opt => `
              <li>
                <div style="border:1px solid black;padding:5px;margin-bottom:5px;cursor:pointer;" data-month="${opt}">
                  <label><input type="radio" name="month_${date_label}" value="${opt}" /> ${opt}</label>
                </div>
              </li>`).join('')}
          </ul>
          <h4>Select Year</h4>
          <ul>
            ${yearOptions.map(opt => `
              <li>
                <div style="border:1px solid black;padding:5px;margin-bottom:5px;cursor:pointer;" data-year="${opt}">
                  <label><input type="radio" name="year_${date_label}" value="${opt}" /> ${opt}</label>
                </div>
              </li>`).join('')}
          </ul>
          <button id="confirm">Confirm</button>
        `;

        var popupWindow = window.open('', '', 'width=400,height=400');
        popupWindow.document.write(popupHTML);

        await new Promise((resolve) => {
          popupWindow.document.getElementById('confirm').addEventListener('click', function () {
            var selectedMonthInput = popupWindow.document.querySelector(`input[name="month_${date_label}"]:checked`);
            var selectedYearInput = popupWindow.document.querySelector(`input[name="year_${date_label}"]:checked`);

            if (selectedMonthInput && selectedYearInput) {
              var selectedMonth = selectedMonthInput.value;
              var selectedYear = selectedYearInput.value;

              monthSelect.value = selectedMonth;
              yearSelect.value = selectedYear;

              monthSelect.dispatchEvent(new Event('change', { bubbles: true }));
              yearSelect.dispatchEvent(new Event('change', { bubbles: true }));

              localStorage.setItem(`dropdown_${date_label}_month`, selectedMonth);
              localStorage.setItem(`dropdown_${date_label}_year`, selectedYear);

              popupWindow.close();
              resolve();
            } else {
              alert("Please select both month and year.");
            }
          });
        });
      }
    }
  }
}

  }    
  
  function exitJob() {
    return new Promise((resolve,reject) => {
      let attempts = 0;
      const maxAttempts = 16;
      
      const intervalId = setInterval(() => {
        if (document.querySelector('h2#post-apply-modal')) {
          const buttons = document.querySelectorAll('button span.artdeco-button__text');
          const doneButton = Array.from(buttons).find(button => button.textContent.trim() === 'Done');
          if (doneButton) {
            doneButton.click();
            clearInterval(intervalId); // Stop checking once the button is found and clicked
          } else {
            const dismissButton = document.querySelector('button.artdeco-modal__dismiss');
            if (dismissButton) {
              dismissButton.click();
              // send click event to the dismiss button
              var clickEvent = new Event('click', { bubbles: true });
              dissmissButton.dispatchEvent(clickEvent);
              clearInterval(intervalId); // Stop checking once the button is found and clicked
            }
          }
        }
        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(intervalId); // Stop checking after 16 unsuccessful attempts
          reject(new Error('Exit job button not found'));
        }
      }, 500); // Check every 500 milliseconds
      resolve();
    });
  }

  async function applyForJob() {
      try {
        // wait for 2 seconds
        await delay(2000);
        await clickAndWait('.serp-page-a75pkb.e8ju0x50');
        // pressWithRetry('.jobs-apply-button.artdeco-button.artdeco-button--3.artdeco-button--primary.ember-view');
      } catch (error) {
        console.log('Apply button not found');
      }
      // try{
      //   await clickAndWait('button[aria-label="Continue to next step"]', 3000);
      // } catch (error) {
      //   console.log('Continue to next step button not found');
      // }
      await delay(1000);
      console.log('GOT TO AFTER pressing EASY APPLY BUTTON');
      while (true) {
        try{
          // try and process the questions on the page.
          await processQuestions('div.jobs-easy-apply-modal__content');
          try {
            console.log('Continue to next step button found')
            // try and continue to the next page.
            await clickAndWait('button[aria-label="Continue to next step"]', 3000);
          }catch{
            try{
              console.log('Continue to next step button not found');
              // If the continue button is gone, try and press the review application button.
              await clickAndWait('button[aria-label="Review your application"]', 3000);
              console.log('Review your application button found');
            }catch{
              console.log('Review button not found');
              // Try and uncheck the follow company checkbox if the review application button is gone.
              await uncheckCheckbox('#follow-company-checkbox');
              console.log('Follow company checkbox unchecked');
              try{
                // If the review button is gone, try and press the submit application button.
                await clickAndWait('button[aria-label="Submit application"]', 3000); 
                console.log('Submit application button found');
                try{
                  await exitJob(); // Wait for exitJob to complete before resolving the promise
                } catch (error) {
                  console.log(error.message);
                }
                break;
              }catch{
                console.log('Submit button not found');
                break;
              }

            }
          }
        } catch (error) {
          console.log('Questions not found');
          break;
        }
      }
  }

  async function applyForAllJobs() {
    console.log("apply was got into");

    var jobCards = document.querySelectorAll('div.slider_container');
    if (jobCards) {
      for (const jobCard of jobCards) {
        jobCard.click();
        await applyForJob();
        await new Promise(resolve => setTimeout(resolve, 2222));
      }
      }
    
  }

  async function goToNextPage() {
    // assumes you start from page 1.
    // Get the pagination container
    const paginationContainer = document.querySelector('div.jobs-search-results-list__pagination');
    console.log(paginationContainer)
    if (paginationContainer) {
      // Get the list of page buttons
      const pageButtons = paginationContainer.querySelectorAll('li.jobs-search-pagination__indicator button');
      console.log(pageButtons)
      // Find the current page button
      const currentPageButton = Array.from(pageButtons).find(button => button.getAttribute('aria-current') === 'true');
      if (currentPageButton) {
        // Update the current page number
        currentPage = parseInt(currentPageButton.textContent, 10);
        console.log('Current page:', currentPage);
      }
  
      // Find the next page button
      const nextPageButton = Array.from(pageButtons).find(button => parseInt(button.textContent, 10) === currentPage + 1);
  
      if (nextPageButton) {
        // Click the next page button
        nextPageButton.click();
        // Update the current page number
        currentPage++;
      } else {
        console.log('Next page button not found');
      }
    } else {
      console.log('Pagination container not found');
    }
  }
  let currentPage = 1;
  async function applyManyPages() {
    let currentPage = 1;
    for (let i = 0; i < 5; i++) {
      await dismissJobsApplied();
      await removeDismissedJobs();
      await removeAppliedJobs();
      await applyForAllJobs();
      await goToNextPage();
    }
  }
  applyManyPages();
}
  