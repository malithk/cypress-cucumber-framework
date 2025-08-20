import 'cypress-xpath';

Cypress.Commands.add('readCSV', (filePath) => {
  return cy.readFile(filePath, 'utf8').then((content) => {
    const lines = content.split('\n').filter(line => line.trim() !== '');
    const headers = lines[0].split(',');
    
    return lines.slice(1).map(line => {
      const values = line.split(',');
      const obj = {};
      headers.forEach((header, index) => {
        obj[header.trim()] = values[index] ? values[index].trim() : '';
      });
      return obj;
    });
  });
});