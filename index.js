/*
Hey there, code traveler!
I tried my best to document the code in here.
I used code from multiple sources, as well as bodging a simple array setup system.

   Copyright 2025 Hijinx

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/

var mypixels = []; // Our pixel array.

function createImage(pixels) { // Create our image.
  var canvas = document.createElement('canvas'); // Make a canvas.
  canvas.width = pixels[0].length; // Our width is the length of the first array.
  canvas.height = pixels.length; // Our height is the length of the whole array.
  var context = canvas.getContext('2d'); // I don't know what canvases do :(
  for(var r = 0; r < canvas.height; r++) { 
   for(var c = 0; c < canvas.width; c++) {
    context.fillStyle = pixels[r][c];
    context.fillRect(c, r, 1, 1); // Fill with color =)
   }
  }
  return canvas.toDataURL('image/jpg'); // Create an image/jpg
}

document.addEventListener('DOMContentLoaded', () => {
 var tmparr = []; // Temp array
 for (var y = 0; y < 128; y++) { // Not the most elegant solution.
  for (var x = 0; x < 128; x++) {
    tmparr.push("#FFF"); // Create a starting array of all white pixels.
  }
  mypixels.push(tmparr); 
  tmparr = [];
 } // 128x128 array grid.
 document.querySelector('img').src = createImage(mypixels); // Push the array to HTML
});

document.getElementById('fileInput').addEventListener('change', function(event) { // When the pixels.txt file gets uplaoded.
        const file = event.target.files[0]; // Get the file.
        if (file) { // If it exists, read it.
          const reader = new FileReader();
          reader.onload = function(e) {
            var lines = e.target.result.toString().replace(/\r/gm, '').split('\n'); // Pesky carriage returns in our precise data.
            parseLines(lines); // Pass it to parseLines()
          };
          reader.readAsText(file); // Read the file.
        }
});

function parseLines(lines) {
    var x_vals = [];
    var y_vals = [];
    var tmp;

    for (var i = 0; i < lines.length; i++) { // For every pixel value, add the X value and Y value to their own seperate arrays.
        tmp = lines[i].split(", ");
        console.log(`Loaded ${tmp[0]}, ${tmp[1]}.`)
        x_vals.push(Number(tmp[0]));
        y_vals.push(Number(tmp[1]));
    }

    if (x_vals.length === 0 || y_vals.length === 0) {
      // If we have invalid values, just kill the function.
      console.error("Invalid values provided.");
      return;
    }

    // Now, to make the image do the image crap.
    for (var i = 0; i < lines.length; i++) { // for every pixel that needs to be drawn, set its color to black.
        mypixels[y_vals[i] + 64][x_vals[i] + 64] = "#000";
        console.log(`Painted ${x_vals[i]}, ${y_vals[i]}.`);
    }
    document.querySelector('img').src = createImage(mypixels); // create our image!!
}