$(document).ready(function () { //JQUERY METHOD execute JS code once the DOM is loaded//

    $.getJSON("data.json", function (data) { //Function to retireve the data from the data.json file
        var tableRows = "";

        $.each(data, function(key, value) {  //function to retireve the key & value pairs from the data.json file

            const cooridinates = value.location; //give coordiates the value of location from the data.json file

            const locationLink = `<a href="https://www.google.com/maps?q=${cooridinates}" target="_blank">Link</a>`; //create link using cooridinates from the data.json file

            tableRows += `<tr data-index="${key}">`;                //insert the data from the .json file into rows & data cells depending on the key value pairs
            tableRows += "<td>" + value.name + "</td>"; 
            tableRows += "<td>" + value.description + "</td>";
            tableRows += "<td>" + locationLink + "</td>";
            tableRows += "</tr>";

        });
        $("#table").append(tableRows); //append the rows and data cells into the table
    });

    const imgArr = [                //array of images for title section 
        "assets/img/img-001.jpg",
        "assets/img/img-002.jpg", 
        "assets/img/img-003.jpg", 
        "assets/img/img-004.jpg", 
        "assets/img/img-005.jpg", 
        "assets/img/img-006.jpg"
    ];

    let currentIndex = 0;   //set the variable currentIndex to zero

    function updateBackground() {                                           //function to insert the array of images into container-text and set the current index for that image
        const container = document.getElementById("container-text");
        container.style.backgroundImage = `url(${imgArr[currentIndex]})`;
    }
    updateBackground();     //update the background once the website initialy loads
       
    document.getElementById("next").addEventListener("click", () => {   //event listener for the next button to scroll forward through the images by index
    currentIndex++; 
    if(currentIndex >= imgArr.length) {
        currentIndex = 0; 
    }
    updateBackground(); //updates the background each time the user clicks the next button
    });

    document.getElementById("prev").addEventListener("click", () => {   //event lilstener for the prev button to scroll backwards through the images by index
    currentIndex--
    if(currentIndex < 0) { 
        currentIndex = imgArr.length -1; 
    }
    updateBackground(); //updates the background each time the user clicks the prev button
    });

     $("#outdoors").click(function() {                                  //Filters the table to only show rows with outdoor-related indices when clicked
            const outdoorIndices = [0, 1, 5, 6, 13, 17, 23, 25, 26];    
            $("#table tr").hide();                                     

            $.each(outdoorIndices, function(i, index) {                
                $(`#table tr[data-index="${index}"]`).show();          
            });
        });

    $("#food").click(function() {                                      //Filters the table to only show rows with food-related indices when clicked
            const foodIndices = [3, 4, 11, 12, 16, 28, 29];
            $("#table tr").hide();

            $.each(foodIndices, function(i, index) {
                $(`#table tr[data-index="${index}"]`).show();
            });
        });


    $("#events").click(function() {                                     //Filters the table to only show rows with event-related indices when clicked
            const eventsIndices = [2, 7, 18, 21, 22, 24, 25, 27];
            $("#table tr").hide();

            $.each(eventsIndices, function(i, index) {
                $(`#table tr[data-index="${index}"]`).show();
            });
        });

    $("#beaches").click(function() {                                //Filters the table to only show rows with event-related indices when clicked
            const beachesIndices = [1, 5, 6, 17, 26];
            $("#table tr").hide();

            $.each(beachesIndices, function(i, index) {
                $(`#table tr[data-index="${index}"]`).show();
            });
        });
    
    $("#family").click(function() {                                     //Filters the table to only show rows with family-related indices when clicked
            const familyIndices = [0, 1, 5, 6, 8, 9, 10, 19, 21, 22];
            $("#table tr").hide();

            $.each(familyIndices, function(i, index) {
                $(`#table tr[data-index="${index}"]`).show();
            });
        });

});