import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'

@Injectable({
  providedIn: 'root'
})
export class AlertService {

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


}
