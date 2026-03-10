import { Component } from '@angular/core';
import { Sidebar } from "../../shared/sidebar/sidebar";
import { AdminNavbar } from "../../shared/admin-navbar/admin-navbar";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-adminlayouts',
  imports: [Sidebar, AdminNavbar, RouterOutlet],
  templateUrl: './adminlayouts.html',
  styleUrl: './adminlayouts.css',
})
export class Adminlayouts {

}
