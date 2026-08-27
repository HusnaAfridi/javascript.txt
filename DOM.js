<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Practice</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 30px;
        }

        .box {
            padding: 20px;
            margin: 10px 0;
            background-color: lightblue;
        }

        button {
            padding: 10px 15px;
            margin: 5px;
            cursor: pointer;
        }
    </style>
</head>

<body>

    <h1 id="title">DOM Practice</h1>

    <p id="paragraph">
        This is a paragraph. You can change me using JavaScript.
    </p>

    <div class="box" id="box">
        I am a box
    </div>

    <input type="text" id="nameInput" placeholder="Enter your name">

    <button id="changeTitle">Change Title</button>
    <button id="changeText">Change Paragraph</button>
    <button id="changeColor">Change Box Color</button>
    <button id="showName">Show Name</button>

    <h2 id="output"></h2>

    <script>
        // Write your JavaScript DOM practice here.

    </script>

</body>
</html>