               let  root1, root2;

      a=prompt("enter value of A");
      b=prompt("enter value of B");
      c=prompt("enter value of C");

      let discri=b*b-4*a*c;

      if (discri>0) {
        root1=(-b+ Math.sqrt(discri))/(2*a);
        root2=(-b- Math.sqrt(discri))/(2*a);
      alert("the roots of the equation are"+ root1+"and"+root2)}
      else if(discri==0){
        root1=root2=-b/(2*a);
        alert("the roots of the equation are"+ root1+"and"+root2)
      }
      else if(discri<0){
        root1=realpart=-b/(2*a);
        root2=imaginarypart=(Math.sqrt(-discri))/(2*a);
        alert(root1+"is the real part and"+root2+"is the imaginary part");
      }
