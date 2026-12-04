# Reflection Questions

## 1. How did `event.preventDefault()` help in handling form submission?

I used `event.preventDefault()` to stop the form from submitting right away. This gave me time to check if all the fields were valid before showing a success message.

## 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?

HTML5 validation attributes, like `required` and `minlength`, help with basic validation. JavaScript validation lets me create custom error messages and add extra checks. I used both because they work together to make the form easier to use.

## 3. Explain how you used `localStorage` to persist and retrieve the username. What are the limitations of `localStorage` for storing sensitive data?

I used `localStorage` to save the username after the form was submitted successfully. When the page loads, I checked for a saved username and displayed it in the username field. One limitation of `localStorage` is that it is not secure, so I would not use it to store sensitive information like passwords.

## 4. Describe a challenge you faced in implementing the real-time validation and how you solved it.

One challenge I faced was checking if the Confirm Password field matched the Password field. I solved it by comparing both values and showing an error message whenever they did not match.

## 5. How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?

I used simple error messages that clearly explained what needed to be fixed. The messages appeared while the user was typing and when the form was submitted, so users could quickly see and correct their mistakes.
