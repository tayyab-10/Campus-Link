const chai = require('chai');
const chaiHttp = require('chai-http');
const server = require('../index'); // Import your server file
const { expect } = chai;

chai.use(chaiHttp);

describe('User Registration', () => {
  it('should register a new user with valid details', (done) => {
    chai
      .request(server)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'testuser@example.com',
        password: 'Password123!',
      })
      .end((err, res) => {
        expect(res).to.have.status(201);
        expect(res.body).to.have.property('message', 'User registered successfully');
        done();
      });
  });

  it('should return 400 if required fields are missing', (done) => {
    chai
      .request(server)
      .post('/api/register')
      .send({
        email: 'testuser@example.com',
      })
      .end((err, res) => {
        expect(res).to.have.status(400);
        expect(res.body).to.have.property('error', 'Name and password are required');
        done();
      });
  });

  it('should return 409 if email already exists', (done) => {
    chai
      .request(server)
      .post('/api/register')
      .send({
        name: 'Test User',
        email: 'existinguser@example.com', // Assuming this email already exists in the DB
        password: 'Password123!',
      })
      .end((err, res) => {
        expect(res).to.have.status(409);
        expect(res.body).to.have.property('error', 'Email already in use');
        done();
      });
  });

  it('should return 400 for invalid email format', (done) => {
    chai
      .request(server)
      .post('/api/register')
      .send({
        name: 'Test User',
        email: 'invalid-email',
        password: 'Password123!',
      })
      .end((err, res) => {
        expect(res).to.have.status(400);
        expect(res.body).to.have.property('error', 'Invalid email format');
        done();
      });
  });

  it('should return 400 for weak password', (done) => {
    chai
      .request(server)
      .post('/api/register')
      .send({
        name: 'Test User',
        email: 'testuser@example.com',
        password: '123',
      })
      .end((err, res) => {
        expect(res).to.have.status(400);
        expect(res.body).to.have.property('error', 'Password is too weak');
        done();
      });
  });
});
