import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Form, Button, Container, Spinner } from 'react-bootstrap';
// import axios from 'axios'; // 🔹 Uncomment when using live API

function IssueChat() {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const role = localStorage.getItem('role') || 'admin';
  const replied_by = localStorage.getItem('userId') || 'admin123';

  useEffect(() => {
    fetchIssueDetails();
    fetchIssueMessages();
  }, [id]);

  const fetchIssueDetails = async () => {
    // 🔻 Dummy data
    const dummyIssue = {
      name: 'Suresh Kumar',
      mobile: '9876543210',
      email: 'suresh@example.com',
      issueType: 'Booking Problem',
      description: 'Payment successful but ticket not generated.'
    };
    setIssue(dummyIssue);

    // ✅ Uncomment for live API
    /*
    try {
      const response = await axios.get(`https://api.thiruulaa.com/issues/view-issue/${id}`);
      setIssue(response.data.data);
    } catch (error) {
      console.error('Error fetching issue:', error);
    }
    */
  };

  const fetchIssueMessages = async () => {
    setLoading(true);

    // 🔻 Dummy replies
    const dummyMessages = [
      {
        role: 'user',
        reply_text: 'I made a payment but didn’t get the confirmation.',
        createdAt: new Date().toISOString()
      },
      {
        role: 'admin',
        reply_text: 'We’re checking this. Please wait a moment.',
        createdAt: new Date().toISOString()
      }
    ];
    setMessages(dummyMessages);
    setLoading(false);

    // ✅ Uncomment for live API
    /*
    try {
      const response = await axios.get(`https://api.thiruulaa.com/issues/${id}/replies`);
      setMessages(response.data.data || []);
    } catch (error) {
      console.error('Error fetching replies:', error);
    } finally {
      setLoading(false);
    }
    */
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);

    // 🔻 Append message locally
    const newMsg = {
      role: role,
      reply_text: newMessage,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, newMsg]);
    setNewMessage('');
    setSending(false);

    // ✅ Uncomment for live API
    /*
    try {
      await axios.post(`https://api.thiruulaa.com/issues/${id}/reply`, {
        reply_text: newMessage,
        role: role,
        replied_by: replied_by,
      });
      setNewMessage('');
      fetchIssueMessages(); 
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
    */
  };

  return (
    <Container className="mt-4">
      <h5 className="bg-primary text-white p-2">Issue Chat: #{id}</h5>

      {issue && (
        <Card className="mb-3">
          <Card.Body>
            <h6>User: {issue.name}</h6>
            <p><strong>Mobile:</strong> {issue.mobile}</p>
            <p><strong>Email:</strong> {issue.email}</p>
            <p><strong>Issue Type:</strong> {issue.issueType}</p>
            <p><strong>Description:</strong> {issue.description}</p>
          </Card.Body>
        </Card>
      )}

      {/* Chat Messages */}
      <Card className="chatbox mb-3" style={{ height: '400px', overflowY: 'auto', padding: '10px' }}>
        {loading ? (
          <div className="text-center text-muted">
            <Spinner animation="border" size="sm" className="me-2" />
            Loading messages...
          </div>
        ) : messages.length === 0 ? (
          <p className="text-muted">No messages yet.</p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`mb-3 ${msg.role === 'admin' ? 'text-end' : 'text-start'}`}>
              <div><strong>{msg.role === 'admin' ? 'Admin' : 'You'}</strong></div>
              <div
                className={`d-inline-block p-2 rounded ${msg.role === 'admin' ? 'bg-success text-white' : 'bg-light border'}`}
                style={{ maxWidth: '70%' }}
              >
                {msg.reply_text}
              </div>
              <div style={{ fontSize: '0.75rem' }} className="text-muted mt-1">
                {new Date(msg.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </Card>

      {/* Send Message Input */}
      <Form onSubmit={handleSend} className="d-flex gap-2">
        <Form.Control
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <Button type="submit" variant="primary" disabled={sending}>
          {sending ? 'Sending...' : 'Send'}
        </Button>
      </Form>

      <div className="mt-3">
        <Link to="/dashboard/manageissues" className="btn btn-outline-secondary btn-sm">← Back to Issues</Link>
      </div>
    </Container>
  );
}

export default IssueChat;
