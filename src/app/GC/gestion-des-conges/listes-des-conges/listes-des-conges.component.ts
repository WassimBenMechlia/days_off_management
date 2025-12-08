import { Component, OnInit, ViewChild, AfterViewInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { MatSort } from "@angular/material/sort";
import { ApiService } from "app/services/api.service";

@Component({
  selector: "app-listes-des-conges",
  templateUrl: "./listes-des-conges.component.html",
  styleUrls: ["./listes-des-conges.component.css"],
})
export class ListesDesCongesComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    "statut",
    "id",
    "nom",
    "prenom",
    "ddebut",
    "dfin",
    "nbr",
    "type",
    "commentaire",
    "descision",
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort) sort: MatSort;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.getdemand1();
  }

  ngAfterViewInit(): void {
    if (this.dataSource) {
      this.dataSource.sort = this.sort;
    }
  }

  getdemand1() {
    this.api.getDemand1().subscribe({
      next: (res) => {
        if (!Array.isArray(res)) {
          this.dataSource = new MatTableDataSource([]);
          return;
        }

        const filteredData = res.filter((d) => {
          const s = (d.status || "").toString().toLowerCase();
          return (
            s === "no reponse" ||
            s === "no response" ||
            s === "pending" ||
            s === "en attente" ||
            s === "" ||
            s === "no reply"
          );
        });

        this.dataSource = new MatTableDataSource(filteredData);
        this.dataSource.sort = this.sort;
      },
      error: (err) => {
        alert("error while fetching the records");
      },
    });
  }

  updateDemand(row: any) {
    const status = "Approuvé";
    const id = row._id || row.id;
    this.api.putDemandStatus(id, status).subscribe({
      next: (res) => {
        alert("Demand has been successfully updated");
        this.getdemand1();
      },
      error: () => {
        alert("Failed to update demand");
      },
    });
  }

  updateDemand1(row: any) {
    const status = "Refusé";
    const id = row._id || row.id;
    this.api.putDemandStatus(id, status).subscribe({
      next: (res) => {
        alert("Demand has been successfully updated");
        this.getdemand1();
      },
      error: () => {
        alert("Failed to update demand");
      },
    });
  }
}
