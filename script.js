var num1 = document.getElementById("num1")
var num2 = document.getElementById("num2")
var num3 = document.getElementById("num3")
var num4 = document.getElementById("num4")
var num5 = document.getElementById("num5")
var num6 = document.getElementById("num6")
var total = document.getElementById("total")
var percentage = document.getElementById("percent")
var result = document.getElementById("result")
function addmarks()
{

    var val1 = Number(num1.value)
    var val2 = Number(num2.value)
    var val3 = Number(num3.value)
    var val4 = Number(num4.value)
    var val5 = Number(num5.value)
    var val6 = Number(num6.value)

    var marks = [val1,val2,val3,val4,val5,val6]
    for(let i=0;i<marks.length;i++)
    {
        if(marks[i]<0 || marks[i]>100)
        {
            alert("Marks must be between 0 and 100!")
            return
        }
    }
    if(
    num1.value == "" ||
    num2.value == "" ||
    num3.value == "" ||
    num4.value == "" ||
    num5.value == "" ||
    num6.value == ""
)
{
    total.textContent = ""
    percentage.textContent = ""
    result.textContent = ""

    alert("Please Enter All Marks")
    return
}
if(
    num1.value <35 ||
    num2.value <35 ||
    num3.value <35 ||
    num4.value <35 ||
    num5.value <35 ||
    num6.value <35
)
{
    result.textContent = "Fail"
}
else{
    result.textContent = "Pass"
}

    var totalmark = val1+val2+val3+val4+val5+val6
    var percent = ((totalmark/600)*100).toFixed(2)
    total.textContent=totalmark
    percentage.textContent = percent
  
}
