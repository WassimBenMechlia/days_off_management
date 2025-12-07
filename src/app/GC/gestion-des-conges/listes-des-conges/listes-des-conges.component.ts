import { Component, OnInit, ViewChild } from "@angular/core";

import { MatTableDataSource } from "@angular/material/table";
import { ApiService } from "app/services/api.service";
@Component({
	selector: "app-listes-des-conges",
	templateUrl: "./listes-des-conges.component.html",
	styleUrls: ["./listes-des-conges.component.css"],
})

export class ListesDesCongesComponent implements OnInit {
	displayedColumns: string[] = [ "nom", "prenom", "ddebut", "dfin", "nbr", "type", "commentaire", "descision"];
	dataSource: MatTableDataSource<any>;
	

	constructor(private api: ApiService) {}

	getdemand1() {
		this.api.getDemand1().subscribe({
		  next: (res) => {
			// filter records by status
			const filteredData = res.filter((record) => record.status === "No reponse");
	
console.log(filteredData.length); // add this line to check the length of the filteredData array

			// create a new MatTableDataSource with filtered data
			this.dataSource = new MatTableDataSource(filteredData);
	  
			console.log(res);
		  },
		  error: (err) => {
			alert("error while fetching the records ");
		  },
		});
	  }
	  
	updateDemand(row) {
		const status = 'Approuvé';
		this.api.putDemandStatus(row.id, status).subscribe({
		  next: (res) => {
			alert("Demand has been successfully updated");
			this.getdemand1();
		  },
		  error: () => {
			alert("Failed to update demand");
		  },
		});
	  }
	  
	  updateDemand1(row) {
		const status = 'Refusé';
		this.api.putDemandStatus(row.id, status).subscribe({
		  next: (res) => {
			alert("Demand has been successfully updated");
			this.getdemand1();
		  },
		  error: () => {
			alert("Failed to update demand");
		  },
		});
	  }
	  
	  
	
	ngOnInit(): void {
		this.getdemand1();
	}

}

