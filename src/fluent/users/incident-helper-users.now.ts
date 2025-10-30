import '@servicenow/sdk/global';
import { Record } from '@servicenow/sdk/core';

// Sample Users for the Incident Helper Application
// These users can be used for testing different scenarios

// Basic User - John Smith
Record({
  $id: Now.ID['user-john-smith'],
  table: 'sys_user',
  data: {
    user_name: 'john.smith',
    first_name: 'John',
    last_name: 'Smith',
    email: 'john.smith@company.com',
    title: 'Business Analyst',
    department: 'Finance',
    phone: '+1-555-0101',
    active: true
  }
});

// Support Agent - Sarah Johnson
Record({
  $id: Now.ID['user-sarah-johnson'],
  table: 'sys_user',
  data: {
    user_name: 'sarah.johnson',
    first_name: 'Sarah',
    last_name: 'Johnson',
    email: 'sarah.johnson@company.com',
    title: 'IT Support Agent',
    department: 'IT',
    phone: '+1-555-0102',
    active: true
  }
});

// Senior Support Agent - Mike Davis
Record({
  $id: Now.ID['user-mike-davis'],
  table: 'sys_user',
  data: {
    user_name: 'mike.davis',
    first_name: 'Mike',
    last_name: 'Davis',
    email: 'mike.davis@company.com',
    title: 'Senior IT Support Agent',
    department: 'IT',
    phone: '+1-555-0103',
    active: true
  }
});

// Basic User - Lisa Wilson
Record({
  $id: Now.ID['user-lisa-wilson'],
  table: 'sys_user',
  data: {
    user_name: 'lisa.wilson',
    first_name: 'Lisa',
    last_name: 'Wilson',
    email: 'lisa.wilson@company.com',
    title: 'Marketing Coordinator',
    department: 'Marketing',
    phone: '+1-555-0104',
    active: true
  }
});

// Support Specialist - Emma Brown
Record({
  $id: Now.ID['user-emma-brown'],
  table: 'sys_user',
  data: {
    user_name: 'emma.brown',
    first_name: 'Emma',
    last_name: 'Brown',
    email: 'emma.brown@company.com',
    title: 'IT Support Specialist',
    department: 'IT',
    phone: '+1-555-0105',
    active: true
  }
});

// Basic User - David Wilson
Record({
  $id: Now.ID['user-david-wilson'],
  table: 'sys_user',
  data: {
    user_name: 'david.wilson',
    first_name: 'David',
    last_name: 'Wilson',
    email: 'david.wilson@company.com',
    title: 'Sales Representative',
    department: 'Sales',
    phone: '+1-555-0106',
    active: true
  }
});