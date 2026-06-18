function turunan() {

    let fungsi = document.getElementById("fungsi").value;

    try {

        let hasil = math.derivative(fungsi, 'x');

        document.getElementById("hasil").innerHTML =
        "Turunan : " + hasil.toString();

    }

    catch{
        document.getElementById("hasil").innerHTML =
        "Input tidak valid";
    }

}



function integral(){

    let fungsi = document.getElementById("fungsi").value;

    try{

        document.getElementById("hasil").innerHTML =
        "Integral : ∫(" + fungsi + ") dx + C";

    }

    catch{
        document.getElementById("hasil").innerHTML =
        "Input tidak valid";
    }

}