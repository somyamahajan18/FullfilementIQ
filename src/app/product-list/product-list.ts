import { Component, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ProductService } from '../product-service';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { switchMap, debounceTime } from 'rxjs';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
displayedColumns: string[] = ['id', 'name', 'price', 'category'];
dataSource = new MatTableDataSource<ProductList>();
search = new FormControl('');
limit = 10;
page = 1;


  @ViewChild(MatSort)
  sort!: MatSort;
  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

constructor(private productService: ProductService) {

}

ngOnInit() {
  this.search.valueChanges.pipe(debounceTime(300)).pipe(switchMap(val =>
    this.productService.getProducts(this.page, this.limit)
  )).subscribe(products => {
    this.dataSource.data = products.items;
  });


this.getProductsList();



}

ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

getProductsList() {
  this.productService.getProducts(this.page, this.limit).subscribe((products) => {
    this.dataSource.data = products.items;
  });

}
}


