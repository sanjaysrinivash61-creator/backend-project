const nodemailer=require('nodemailer');

let sendemail=async()=>{
    //Create a transporter
let transporter=await nodemailer.createTransport({
    service:"gmail",
    auth:{

        user:'srinisrinivash61@gmail.com',
        pass:'oppx nrgn nfyo rklm'

    }
})
let messageformat={
    from:'srinisrinivash61@gmail.com',
    to:'sanjaysrinivash.s2025it@sece.ac.in',
    subject:"Account Creation",
    text:"Hello World",
    html:"<b>Hello World</b>",
}


//send a mail
await transporter.sendMail(messageformat)
console.log("email sent")
}
sendemail();