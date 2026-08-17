# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newTask.spec.js >> Order Confirmation
- Location: tests\newTask.spec.js:5:1

# Error details

```
ReferenceError: page is not defined
```

# Test source

```ts
  1  | const {newTask1}=require('../pageobjects/newTask1');
  2  | const {newTask2}=require('../pageobjects/newTask2');
  3  | const {newTask3}=require('../pageobjects/newTask3');
  4  | 
  5  | class newTaskManager{
  6  | 
  7  | constructor(){
> 8  |  this.NewTask1=new newTask1(page);
     |                             ^ ReferenceError: page is not defined
  9  |  this.NewTask2=new newTask2(page);
  10 |  this.NewTash3=new newTask3(page);
  11 | 
  12 | }
  13 | 
  14 | }
  15 | module.exports={newTaskManager};
```