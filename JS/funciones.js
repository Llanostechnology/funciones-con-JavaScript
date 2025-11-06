/** son una forma de agrupar ciertas instruciones de codigo y asi podemos llamarlas en bloque  */

function saludo(){
   alert("Esta es una funcion")

}
saludo();


/** Funciones con parametros */
 function saludo(nombre) {
    var nombreR = nombre;
    alert("Hola"+ nombreR);

    
 }

 saludo("Jose");

 /** Funciones que devuelven valores */

 function saludo(nombre){
   var cadena = "hola"+ nombre;
   return cadena;

 }

 alert(saludo("José"));
 