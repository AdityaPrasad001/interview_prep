// console.log("Hello, World!");

// // var vs let vs const

// //Scope: Scope determines the accessibility of variables. In JavaScript, there are three types of scope: global, function, and block scope.
// `Global Scope: Variables declared outside any function or block are in the global scope. They can be accessed from anywhere in the code.</p>

// 'var' is function scope but 'let' and 'const' are block scoped.
//     Function Scope
//     Example:
// `
//         var x = 10;
//         {
//             var y = 20
//         }
//         console.log(x); // 10
//         console.log(y); // 20

//         // `Here var can be access from anywhere within the function.`

// `   Block Scope
//     Example:
// `
//        {
//             let a = 10;
//             const b = 20;
//             console.log(a); // 10
//             console.log(b); // 20
//         }

//     `Here a and b can only be accessed within the block.
//     When accessed outside the block, a and b will throw a ReferenceError.`
//       //console.log(a); // ReferenceError: a is not defined
//       //console.log(b); // ReferenceError: b is not defined

// // Varriable shadowing: Variable shadowing occurs when a variable declared in a local scope has the same name as a variable in an outer scope. The local variable shadows the outer variable, making it inaccessible within that scope.
// ` Example:`        
//     let shadowdedVar = "Outer";
//     {
//         let shadowdedVar = "Inner";
//         console.log(shadowdedVar); // "Inner"
//     }
//     console.log(shadowdedVar); // "Outer"

// `Note: var can be shadowed by let and const, but let and const cannot be shadowed by var.`
// `Example:`
//     var shadowedVar = "Outer";
//     //let shadowedlet = "Outer Let";
//     {
//         let shadowedVar = "Inner"; // This shadows the outer var
//         var shadowedlet = "Inner Let"; // This does not shadow the outer let
//         // Uncaught SyntaxError: Identifier 'shadowedlet' has already been declared.
//         console.log(shadowedVar); // "Inner"
//         console.log(shadowedlet); // "Inner Let"
//     }

// // Declaration:
// `Declaration: The act of defining a variable without assigning a value to it.` 
// `var can be declared as many times as you want, but let and const can only be declared once in the same scope.`
// `Example:`
//     var declaredVar;
//     var declaredVar; // No error

//     let declaredLet;
//     //let declaredLet; // Uncaught SyntaxError: Identifier 'declaredLet' has already been declared.

// // Declaration without initialization:
// `Declaration without initialization: Declaring a variable without assigning a value to it.`
// `var and let can be declared without initialization, but const must be initialized at the time of declaration.`

// `Example:`
//     var uninitializedVar; // undefined
//     let uninitializedLet; // undefined
//     //const uninitializedConst; // Uncaught SyntaxError: Missing initializer in const declaration

// // Redeclaration and reassignment:
// `Redeclaration: The act of declaring a variable that has already been declared in the same scope.`
// `Reassignment: The act of changing the value of a variable that has already been declared.`
// `var can be redeclared and reassigned, let can be reassigned but not redeclared, and const cannot be redeclared or reassigned.`

// `Example:`
//     var redeclaredVar = "First Declaration";
//     `value can be changed`
//     redeclaredConst = "Changed Declaration"; // No error, but value is changed
//     `can also be redeclared in the same scope`
//     var redeclaredVar = "Second Declaration"; // No error

//     let redeclaredLet = "First Declaration";
//     `value can be changed`
//     redeclaredLet = "Second Declaration"; // No error, but cannot redeclare
//     `cannot be redeclared in the same scope`
//     //let redeclaredLet = "Third Declaration"; // Uncaught SyntaxError: Identifier 'redeclaredLet' has already been declared

//     const redeclaredConst = "First Declaration";
//     `neither value can be changed nor redeclared.`
//     //const redeclaredConst = "Second Declaration"; // Uncaught SyntaxError: Identifier 'redeclaredConst' has already been declared
//     //redeclaredConst = "Changed Declaration"; // Uncaught TypeError: Assignment to constant variable

// // Hoisting:
// `Hoisting: Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during the compilation phase.`

// ` to understand hoisting, we need to understand the concept of the execution context.`
// `Execution Context: An execution context is an environment in which JavaScript code is executed. It consists of the variable object, scope chain, and this value.`
// `There are two Phases of Execution Context:`
// `1. Creation Phase: In this phase, the variable object is created, and the variables are assigned to undefined. Whereas the Functions are assigned the value of the function object.`
// `2. Execution Phase: In this phase, the code is executed line by line.`
// `Example:`
//     console.log(hoistedVar); // undefined
//     var hoistedVar = "I am hoisted";
//     console.log(hoistedVar); // "I am hoisted"

// // Hoisting with let and const
// `let and const are also hoisted, but they are not initialized. Accessing them before their declaration will result in a ReferenceError due to the Temporal Dead Zone (TDZ).`
// `Example:`
//     console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization
//     let hoistedLet = "I am hoisted";
//     console.log(hoistedLet); // "I am hoisted"

//     console.log(hoistedConst); // ReferenceError: Cannot access 'hoistedConst' before initialization
//     const hoistedConst = "I am hoisted";
//     console.log(hoistedConst); // "I am hoisted"