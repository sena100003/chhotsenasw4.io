function addSubject(){
    var subject = document.getElementById("subject").value.trim();
    var listsubject = document.getElementById("subject");
    if(subject== ""){
        alert("Please input your subject!");
        return;
    }else{
        //Validateion duplicate value
        if(isDuplicate(subject)){
            alert("The value subject has already exists.");
            listsubject.focus();
            listsubject.value="";
            return;
        }
        var li = document.createElement("li");
        // li.textContent = subject;
        
        li.className = "list-item";
        var span = document.createElement("span");
        span.textContent = subject;
        span.className = "subject-text";
        var editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
       
        editBtn.onclick = function(){
            var newSubject = prompt("Edit Subject: ",span.textContent);
             
            if(newSubject!=null && newSubject !=""){
                if(isDuplicate(newSubject)){
                alert("The value subject has already exists.");
                span.textContent = subject;
            return;
            }
                span.textContent = newSubject;
            }
            

        };
        // Create element button delete 
        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function(){
            if(confirm("Are you sure do you want to delete this subject?")){
            li.remove();
            }
        }
        
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        document.getElementById("listsubject").appendChild(li);
        document.getElementById("subject").value = "";
    }
}

//  create funtion check duplicate value 
function isDuplicate(subject) {
    var list = document.getElementById("listsubject");
    var items = list.getElementsByTagName("span");

    for (var i = 0; i < items.length; i++) {
        if (items[i].textContent.trim().toLowerCase() === subject.trim().toLowerCase()) {
            return true;
        }
    }
    return false;
}
