// Dependencies
import { useState } from 'react';
import emailjs from '@emailjs/browser';

// MUI Components
import { Alert, Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';

// Constants
import { services } from './ServicesGrid';

// Utils
import { logEvent } from '../utils/Ganalytics';

// The business email is the recipient in the EmailJS template itself
// (template "To Email" = allenhurstcleaners@gmail.com). It is also sent
// as a template parameter below in case the template uses it.
const BUSINESS_EMAIL = 'allenhurstcleaners@gmail.com';

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const isEmailConfigured = Boolean(emailConfig.serviceId && emailConfig.templateId && emailConfig.publicKey);
const NOT_CONFIGURED_MESSAGE = 'Email is not set up yet — please call us at 732-531-4213 or email allenhurstcleaners@gmail.com directly.';

const emptyForm = { name: '', email: '', phone: '', service: 'General inquiry', message: '' };

const ContactForm = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [statusMessage, setStatusMessage] = useState('');

  const setField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'That email address does not look right — please check it.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please write a message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    logEvent('ContactForm', 'Submit', `Service: ${form.service}, Message: ${form.message.length} characters`);

    // Never attempt to send without all three EmailJS values.
    if (!isEmailConfigured) {
      setStatus('error');
      setStatusMessage(NOT_CONFIGURED_MESSAGE);
      return;
    }

    setStatus('sending');
    setStatusMessage('');
    try {
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          phone: form.phone.trim(),
          service: form.service,
          message: form.message.trim(),
          to_email: BUSINESS_EMAIL,
        },
        { publicKey: emailConfig.publicKey },
      );
      logEvent('ContactForm', 'Submit Success', `Service: ${form.service}`);
      setStatus('success');
    } catch (error) {
      console.error('EmailJS send failed:', error);
      logEvent('ContactForm', 'Submit Error', `Service: ${form.service}`);
      setStatus('error');
      setStatusMessage('Sorry, your message could not be sent. Please try again, or call us at 732-531-4213.');
    }
  };

  const handleSendAnother = () => {
    setForm(emptyForm);
    setErrors({});
    setStatus('idle');
    setStatusMessage('');
  };

  if (status === 'success') {
    return (
      <>
        <Typography variant="h5" gutterBottom>
          Send Us a Message
        </Typography>
        <Alert severity="success" sx={{ mb: 2 }}>
          Thank you, {form.name.trim() || 'for your message'}! Your message has been sent — we&apos;ll get back to you soon.
        </Alert>
        <Button variant="outlined" onClick={handleSendAnother}>
          Send another message
        </Button>
      </>
    );
  }

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Send Us a Message
      </Typography>
      {!isEmailConfigured && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {NOT_CONFIGURED_MESSAGE}
        </Alert>
      )}
      {status === 'error' && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {statusMessage}
        </Alert>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <TextField
          fullWidth
          label="Name"
          name="name"
          margin="normal"
          required
          value={form.name}
          onChange={setField('name')}
          error={Boolean(errors.name)}
          helperText={errors.name}
          disabled={status === 'sending'}
        />
        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          margin="normal"
          required
          value={form.email}
          onChange={setField('email')}
          error={Boolean(errors.email)}
          helperText={errors.email}
          disabled={status === 'sending'}
        />
        <TextField
          fullWidth
          label="Phone (optional)"
          name="phone"
          type="tel"
          margin="normal"
          value={form.phone}
          onChange={setField('phone')}
          disabled={status === 'sending'}
        />
        <FormControl fullWidth margin="normal">
          <InputLabel id="contact-service-label">Service</InputLabel>
          <Select
            labelId="contact-service-label"
            label="Service"
            value={form.service}
            onChange={setField('service')}
            disabled={status === 'sending'}
          >
            <MenuItem value="General inquiry">General inquiry</MenuItem>
            {services.map((service) => (
              <MenuItem key={service.title} value={service.title}>
                {service.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Message"
          name="message"
          multiline
          rows={4}
          margin="normal"
          required
          value={form.message}
          onChange={setField('message')}
          error={Boolean(errors.message)}
          helperText={errors.message}
          disabled={status === 'sending'}
        />
        <Box display="flex" justifyContent="flex-end" mt={2}>
          <Button type="submit" variant="contained" color="primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </Button>
        </Box>
      </form>
    </>
  );
};

export default ContactForm;
