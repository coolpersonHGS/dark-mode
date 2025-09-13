

function darkmode()
{
    const body = document.body;
    //toggle code
    if(body.style.backgroundColor === 'white')
    {
    //if its white, become black
    body.style.backgroundColor = 'black';
     body.style.color = 'white';
    }
    else
    {
        //if black, become white
    body.style.backgroundColor = 'white';
    body.style.color = 'black';
    }
}