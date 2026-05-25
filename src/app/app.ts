import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

/* PRIME NG */

import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    CommonModule,
    ButtonModule,
    TableModule,
    CardModule,
    TagModule,
    SelectModule,
    InputTextModule
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  menuOpen = false;
  toggleMenu() {
  this.menuOpen = !this.menuOpen;
}

closeMenu() {
  this.menuOpen = false;
}

  isScrolled = false;

@HostListener('window:scroll', [])
onWindowScroll() {
  this.isScrolled = window.scrollY > 30;
}

  products = [
    {
      segment: 'Enterprise',
      code: 'Nx 1',
      name: 'Financial Accounting Management',
      desc: '-'
    },
    {
      segment: 'Enterprise',
      code: 'Nx 2',
      name: 'Material Management',
      desc: '-'
    },
    {
      segment: 'Enterprise',
      code: 'Nx 3',
      name: 'Fixed Asset Management',
      desc: '-'
    },
    {
      segment: 'Enterprise',
      code: 'Nx 4',
      name: 'Billing Management',
      desc: 'Customer & Supplier/Vendor GST'
    },
    {
      segment: 'Enterprise',
      code: 'Nx 5',
      name: 'PSE Management',
      desc: 'Production, Sales & Expenditure'
    },
    {
      segment: 'Enterprise',
      code: 'Nx 6',
      name: 'HR and Payroll',
      desc: 'Recruitment, OM-Organisation Management, PA-Personal Administration, LV-Leave Management, Payroll, TDS, PMS, Travel Management, Training & Event Management'
    },
    {
      segment: 'Education',
      code: 'Nx 7',
      name: 'School ERP',
      desc: '-'
    },
    {
      segment: 'Education',
      code: 'Nx 8',
      name: 'College ERP',
      desc: '-'
    },
    {
      segment: 'Education',
      code: 'Nx 9',
      name: 'University ERP',
      desc: '-'
    },
    {
      segment: 'Education',
      code: 'Nx 10',
      name: 'Fee Management',
      desc: '-'
    },
    {
      segment: 'Education',
      code: 'Nx 11',
      name: 'Library Management System',
      desc: '-'
    },
    {
      segment: 'Others',
      code: 'Nx 12',
      name: 'Property Management',
      desc: '-'
    },
    {
      segment: 'Others',
      code: 'Nx 13',
      name: 'Background Verification System',
      desc: '-'
    },
    {
      segment: 'Others',
      code: 'Nx 14',
      name: 'QMS (Query Management System)',
      desc: '-'
    },
    {
      segment: 'Others',
      code: 'Nx 15',
      name: 'Loan Management',
      desc: '-'
    },
    {
      segment: 'Others',
      code: 'Nx 16',
      name: 'Super Store Management',
      desc: '-'
    },
    {
      segment: 'Website,MobApp & E-Commerce',
      code: 'Nx 17',
      name: 'WebSite Development',
      desc: '-'
    },
    {
      segment: 'Website,MobApp & E-Commerce',
      code: 'Nx 18',
      name: 'Mobile App Development',
      desc: '-'
    },
    {
      segment: 'Website,MobApp & E-Commerce',
      code: 'Nx 19',
      name: 'E-Commerce Site Development',
      desc: '-'
    },
    {
      segment: 'SAP',
      code: '',
      name: 'SAP Implementation and Support',
      desc: 'HCM, MM, SD, FICO, ABAP'
    }
  ];

  services = [
    {
      image: '/assets/angular-node.jpg',
      title: 'Angular 13/14 + Node.js + MS SQL',
      description: 'Product Design and Development'
    },
    {
      image: '/assets/mobile-app.png',
      title: 'Cross Platform Mobile Apps',
      description: 'Design,Development & Hosting'
    },
    {
      image: '/assets/sap.jpg',
      title: 'SAP Implementation',
      description: 'Design and development'
    },
    {
      image: '/assets/web-development.jpg',
      title: 'Web Application Development',
      description: 'Using Angular 13/14 +Node.js+MS SQL'
    },
    {
      image: '/assets/software.jpg',
      title: 'Custom Software Development',
      description: 'Design, Development and Hosting'
    },
    {
      image: '/assets/php-mysql.png',
      title: 'ERP Design and Development',
      description: 'Design, Development and Deployment'
    }
  ];

  technologies = [
    {
      name: 'Angular',
      description: 'Angular is one of the most emerging technologies and very widely spread framework used by IT Industry. Without any doubt this is one of the most popular framework in modern web developing world for UI/UX'
    },
    {
      name: 'Node.Js',
      description: 'Node.Js is one of the most emerging technologies to create server side applications and It is the future of web !. The key benifits using this are fast delivery,high efficiency and quick and easy modification.'
    },
    {
      name: 'React',
      description: 'React is one of the most emerging technologies and very widely spread framework used by IT Industry. Without any doubt this is one of the most popular framework in modern web developing world for UI/UX'
    },
    {
      name: 'MS SQL',
      description: 'MS SQL is one of the main RDBMS that serves a wide range of software application for business intelligence and analysis in corporate environments. It incorporates a set of std. language programming extensions .'
    }
  ];

  contactServices = [
  { label: 'Select Services', value: '' },
  { label: 'Custom Software Design & Development.', value: 'custom-software' },
  { label: 'Website Design & Development', value: 'website' },
  { label: 'ERP Design & Development', value: 'erp' },
  { label: 'Project Based Summer Training', value: 'summer-training' },
  { label: 'Job Oriented Training', value: 'job-training' },
  { label: 'SAP Training', value: 'sap-training' },
  { label: 'SAP Implementation & Support', value: 'sap-support' }
];

}