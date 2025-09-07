interface Contact { 
  id: number; 
  name: string;  
  email?: string; 
  phone?: string; 
  tags?: string[]; 
}


const contacts: Contact[] = [];


function addContact(contact: Contact): void {
  contacts.push(contact);
  console.log(`Added contact: ${contact.name}`);
}

function listContacts(): void {
  console.log("All contacts:");
  contacts.forEach(contact => {
    console.log(contact);
  });
}


function findByName(name: string): Contact[] {
  const results = contacts.filter(contact => 
    contact.name.toLowerCase().includes(name.toLowerCase())
  );
  console.log(`Found ${results.length} contact(s) matching "${name}":`);
  console.log(results);
  return results;
}

function removeById(id: number): boolean {
  const index = contacts.findIndex(contact => contact.id === id);
  if (index !== -1) {
    const removed = contacts.splice(index, 1)[0];
    console.log(`Removed contact: ${removed.name}`);
    return true;
  }
  console.log(`No contact found with id ${id}`);
  return false;
}

