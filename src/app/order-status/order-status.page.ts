import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import axios from 'axios';
@Component({
  selector: 'app-order-status',
  templateUrl: './order-status.page.html',
  styleUrls: ['./order-status.page.scss'],
  standalone: false
})
export class OrderStatusPage implements OnInit {

queue:any;
status:any = "pending";
constructor(private router:Router){}

interval:any;
  ip: any;
ngOnInit(){

    this.ip = localStorage.getItem('ipAddress');
const nav = this.router.getCurrentNavigation();
this.queue = nav?.extras.state?.['queue'];

if(!this.queue){
  this.router.navigate(['/order-type']);
  return;
}

this.checkStatus();

this.interval = setInterval(()=>{
  this.checkStatus();
},3000);

}

ionViewWillLeave(){
  clearInterval(this.interval);
}

checkStatus(){
axios.get(`http://${this.ip}/kiosk/check_status.php?queue=`+this.queue)
.then(res=>{
  this.status = res.data.status;
});

}

backToMenu(){
  this.queue = null;     
  this.status = null;    

  this.router.navigate(['/order-type'], {
    replaceUrl: true     
  });
}

}
