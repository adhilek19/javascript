p=""
for(i=0; i<=4;i++)
{
    for (j=0;j<=i;j++){
       p+=String.fromCharCode(65+j)
    }
    p+='\n';

}
console.log(p);
