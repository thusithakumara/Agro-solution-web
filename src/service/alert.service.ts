import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'

@Injectable({
  providedIn: 'root'
})
export class AlertService {


getSwal(){
  return Swal;
}

  ShowErrorMessage(msg:string){
      Swal.fire({
      title: "Warning",
      text: msg,
      icon: "info"
    });
  }


  ShowInfoMessage( title:string,msg:string){
      Swal.fire({
      title: title,
      text: msg,
      icon: "info"
    });
  }



ShowSuccessMessage(msg:string){
   Swal.fire({
      title: "Success",
      text: msg,
      icon: "success"
    });
}

getSomethingWentWrongMessage() {
    Swal.fire({
      heightAuto: false,
      icon: 'error',
      title: "Something went wrong",
      text: "Try again",
      footer: 'You can try again!'
    })
  }

  showWaitMessage(msg: string) {
    if (msg === "") {
      msg = " Your request processing...";
    }

    let timerInterval: any
    Swal.fire({
      heightAuto: false,
      title: 'Please wait!',
      html: msg,
      timerProgressBar: true,
      allowEscapeKey: false,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading()
        timerInterval = setInterval(() => {
        }, 100)
      },
      willClose: () => {
        clearInterval(timerInterval)
      }
    }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
        console.log('I was closed by the timer')
      }
    })
  }

  closeWaitMessage() {
    Swal.close();
  }


async getConfirmAlert(title: string, message: string): Promise<boolean> {
  const result = await Swal.fire({
    title: title,
    text: message,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes",
    cancelButtonText: "Cancel"
  });

  return result.isConfirmed;
}


  async GetConfirmAlertWithReason(title:string) {
  try {
 
    let inputValue = "";
    const { value: ipAddress } = await Swal.fire({
      title: title,
      input: "text",
      inputLabel: "",
      inputValue,
      showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return "You need to write something!";
        }
        return null;
      }
    });

    if (ipAddress) {
      return ipAddress; 
    } else {
      return null; 
    }
  } catch (error) {
    console.error("Error fetching IP:", error);
    return null; 
  }
}




 async ShowTypingConfirmAlert() {
  try {
 
    let inputValue = "";
    let num1 = this.getRandomInt(0,6);
    let num2 = this.getRandomInt(1,3);
    let total = num1 + num2;
    let title = num1 + " + " + num2 + " = ?";
    const { value: ipAddress } = await Swal.fire({
      title: title,
      input: "number",
      inputLabel: "Type Answer below",
      inputValue,
      showCancelButton: true,
      inputValidator: (value) => {
        if (!value) {
          return "You need to write something!";
        }
        return null;
      }
    });

    if (ipAddress) {
      if(ipAddress == total){
        return true;
      }
      return null; 
    } else {
      return null; 
    }
  } catch (error) {
    console.error("Error fetching IP:", error);
    return null; 
  }
}



private getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}



async ShowAlertWithTextArea(data:string, labelText:string){
  const { value: text } = await Swal.fire({
    input: "textarea",
    inputLabel: labelText,
    inputValue: data,
    inputPlaceholder: "Type your message here...",
    inputAttributes: {
      "aria-label": "Type your message here"
  },
  showCancelButton: true
  });
  if (text) {
   return text;
  } else{
    return null;
  }
}

}
