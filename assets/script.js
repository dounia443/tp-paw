$(document).ready(function() {

    // -------------------------
    // Add Student Validation
    // -------------------------
    $("#submitStudent").click(function () {

        let id = $("#student_id").val().trim();
        let ln = $("#lastname").val().trim();
        let fn = $("#firstname").val().trim();
        let email = $("#email").val().trim();

        if (id === "" || ln === "" || fn === "" || email === "") {
            alert("All fields are required.");
            return;
        }

        if (!/^[0-9]+$/.test(id)) {
            alert("Student ID must be numeric");
            return;
        }

        if (!/^[A-Za-z]+$/.test(ln) || !/^[A-Za-z]+$/.test(fn)) {
            alert("Names must contain only letters");
            return;
        }

        $("#message").text("Student added successfully!");
    });


    // -------------------------
    // Attendance Table (Example Data)
    // -------------------------
    let data = [
        {name:"Karim", s1:"P", s2:"A", s3:"P", s4:"P", s5:"P"},
        {name:"Youssef", s1:"A", s2:"A", s3:"P", s4:"A", s5:"P"},
        {name:"Fatima", s1:"P", s2:"P", s3:"P", s4:"P", s5:"P"},
    ];

    data.forEach(student => {
        let abs = ["s1","s2","s3","s4","s5"].filter(s => student[s] === "A").length;

        let participation =
            abs === 0 ? "Excellent participation" :
            abs === 1 ? "Good participation" :
            abs === 2 ? "Warning" :
            "Excluded – You need to participate more";

        $("#attendanceTable").append(`
            <tr>
                <td>${student.name}</td>
                <td>${student.s1}</td>
                <td>${student.s2}</td>
                <td>${student.s3}</td>
                <td>${student.s4}</td>
                <td>${student.s5}</td>
                <td>${abs}</td>
                <td>${participation}</td>
            </tr>
        `);
    });

    // -------------------------
    // Highlight Excellent Students
    // -------------------------
    $("#highlightBest").click(function () {
        $("#attendanceTable tr").each(function () {
            if ($(this).find("td:last").text().includes("Excellent")) {
                $(this).css("background", "lightgreen");
            }
        });
    });

    // -------------------------
    // Reset colors
    // -------------------------
    $("#resetColors").click(function () {
        $("#attendanceTable tr").css("background", "");
    });

    // -------------------------
    // Show Report Button
    // -------------------------
    $("#showReport").click(function () {
        alert("Report: \nTotal students: 3\nData displayed in table.");
    });

});
