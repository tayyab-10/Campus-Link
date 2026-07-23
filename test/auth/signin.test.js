describe('User Sign-In', () => {
    it('should log in a user with valid credentials', (done) => {
      chai
        .request(server)
        .post('/api/signin')
        .send({
          email: 'testuser@example.com',
          password: 'Password123!',
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body).to.have.property('token'); // Assuming JWT token is returned
          done();
        });
    });
  
    it('should return 401 for incorrect password', (done) => {
      chai
        .request(server)
        .post('/api/signin')
        .send({
          email: 'testuser@example.com',
          password: 'WrongPassword',
        })
        .end((err, res) => {
          expect(res).to.have.status(401);
          expect(res.body).to.have.property('error', 'Invalid email or password');
          done();
        });
    });
  
    it('should return 404 if email is not registered', (done) => {
      chai
        .request(server)
        .post('/api/signin')
        .send({
          email: 'nonexistent@example.com',
          password: 'Password123!',
        })
        .end((err, res) => {
          expect(res).to.have.status(404);
          expect(res.body).to.have.property('error', 'User not found');
          done();
        });
    });
  
    it('should return 400 if email or password is missing', (done) => {
      chai
        .request(server)
        .post('/api/signin')
        .send({
          email: 'testuser@example.com',
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          expect(res.body).to.have.property('error', 'Email and password are required');
          done();
        });
    });
  
    it('should return 400 for invalid email format', (done) => {
      chai
        .request(server)
        .post('/api/signin')
        .send({
          email: 'invalid-email',
          password: 'Password123!',
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          expect(res.body).to.have.property('error', 'Invalid email format');
          done();
        });
    });
  });
  