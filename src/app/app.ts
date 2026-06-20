import { Component, HostListener, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from './services/supabase.service';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TableModule,
    SelectModule,
    InputTextModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  menuOpen = false;
  isScrolled = false;
  selectedService = '';
  visitorCount = signal(99);

  navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'Technologies', href: '#technologies' },
    { label: 'Contact', href: '#contact' }
  ];

  stats = [
    { value: '10+', label: 'Years leadership experience' },
    { value: '20', label: 'Business software modules' },
    { value: '10+', label: 'Industry domains served' }
  ];

  directors = [
    {
      name: 'Binay Chandra Ghosh',
      role: 'Director',
      qualification: 'MCA, MBA',
      image: '/assets/01.png',
      bio: 'A veteran of the IT service industry with over 25 years of experience in IT management and consulting. He brings deep expertise in business process analysis, project planning, custom software development, SAP implementation, and ERP delivery across engineering, construction, cement, infrastructure, real estate, education, IT, fertilizers, and healthcare.'
    },
    {
      name: 'Dr. A K Anand',
      role: 'Director',
      qualification: 'MBA, B.Tech',
      image: '/assets/01.png',
      bio: 'An experienced sales and marketing leader across automotive, BFSI, white goods, and manufacturing markets.He holds a Doctorate in Management with an MBA in Marketing Management. He guides product development, market segmentation, product positioning, and CRM-based sales strategy.'
    },
    {
      name: 'Dr. Jia Lal',
      role: 'Advisor',
      qualification: 'Ph.D IIT Roorkee',
      image: '/assets/01.png',
      bio: 'A senior IT service leader with over 40 years of experience in IT management, consulting, education systems, ERP, SAP automation, and infrastructure transformation. He holds a Ph.D. from IIT Roorkee and former Vice President of JIL Information Technology Limited.He guides product development, automation, and technology implementation.'
    }
  ];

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
      image: '/assets/angular.png',
      title: 'Angular + Node.js + MS SQL',
      description: 'Product design, development, and modernization'
    },
    {
      image: '/assets/cross-app.png',
      title: 'Cross Platform Mobile Apps',
      description: 'Design, development, deployment, and hosting'
    },
    {
      image: '/assets/sap-new.jpg',
      title: 'SAP Implementation',
      description: 'Implementation and support for core SAP modules'
    },
    {
      image: '/assets/web-apps.jpg',
      title: 'Web Application Development',
      description: 'Responsive enterprise web systems'
    },
    {
      image: '/assets/software-dev.jpg',
      title: 'Custom Software Development',
      description: 'Tailored workflows for growing organizations'
    },
    {
      image: '/assets/php-mysql.png',
      title: 'ERP Design and Development',
      description: 'ERP architecture, deployment, and support'
    }
  ];

  technologies = [
    {
      name: 'Angular',
      description: 'A modern framework for building scalable interfaces, structured workflows, and maintainable enterprise applications.'
    },
    {
      name: 'Node.Js',
      description: 'A fast server-side platform for APIs, integrations, and real-time systems with efficient delivery cycles.'
    },
    {
      name: 'React',
      description: 'A flexible UI library used for interactive product experiences and component-driven frontend development.'
    },
    {
      name: 'MS SQL',
      description: 'A reliable relational database platform for business intelligence, reporting, and high-volume operational systems.'
    }
  ];

  contactServices = [
    { label: 'Custom Software Design & Development', value: 'custom-software' },
    { label: 'Website Design & Development', value: 'website' },
    { label: 'ERP Design & Development', value: 'erp' },
    { label: 'Project Based Summer Training', value: 'summer-training' },
    { label: 'Job Oriented Training', value: 'job-training' },
    { label: 'SAP Training', value: 'sap-training' },
    { label: 'SAP Implementation & Support', value: 'sap-support' }
  ];

  formData = {
  Full_Name: '',
  Email: '',
  Phone: '',
  Services: '',
  Requirements: ''
};

  constructor(
  private supabaseService: SupabaseService
  ) {}

  ngOnInit() {
    this.updateVisitorCount();
  }

  private async updateVisitorCount() {
    if (typeof localStorage === 'undefined' || typeof sessionStorage === 'undefined') {
      return;
    }

    const sessionKey = 'nxtiplus_visit_counted';
    const procedureName = sessionStorage.getItem(sessionKey)
      ? 'get_visitor_count'
      : 'increment_visitor_count';

    const { data, error } = await this.supabaseService.supabase.rpc(procedureName);

    if (error) {
      console.error(error);
      return;
    }

    this.visitorCount.set(Number(data ?? 999));
    sessionStorage.setItem(sessionKey, 'true');
  }

  async submitForm() {
  console.log(this.formData);
  this.formData.Services = this.selectedService;

  const dataToInsert = {
    Full_Name: this.formData.Full_Name,
    Email: this.formData.Email,
    Phone: this.formData.Phone,
    Services: this.formData.Services,
    Requirements: this.formData.Requirements
  };

  const { error } = await this.supabaseService.supabase
    .from('Proj')
    .insert([dataToInsert]);

  if (error) {
    console.error(error);
    alert(error.message);
    return;
  }

  await fetch(
  'https://ijgwzweclxumdicnqqla.supabase.co/functions/v1/send-email',
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      full_name: this.formData.Full_Name,
      email: this.formData.Email,
      phone: this.formData.Phone,
      service: this.formData.Services,
      requirements: this.formData.Requirements
    })
  }
  );

  alert('Message Sent Successfully');

  this.formData = {
    Full_Name: '',
    Email: '',
    Phone: '',
    Services: '',
    Requirements: ''
  };

  this.selectedService = '';
}

  
  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

}
