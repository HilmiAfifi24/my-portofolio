import React, { useRef, useState } from 'react';
import '../assets/styles/Contact.scss';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';

function Contact() {

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const form = useRef();

  const sendToWhatsApp = (e: any) => {
    e.preventDefault();

    setNameError(name === '');
    setEmailError(email === '');
    setMessageError(message === '');

    if (name !== '' && email !== '' && message !== '') {
      const text = `Halo, saya ${name} (${email}).\n\n${message}`;
      window.open(`https://wa.me/6282336129185?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Kontak</h1>
          <p>Terbuka untuk peluang full-time maupun proyek. Hubungi saya di hilmiafifi65@gmail.com atau +62 823-3612-9185.</p>
          <Box
            ref={form}
            component="form"
            noValidate
            autoComplete="off"
            className='contact-form'
          >
            <div className='form-flex'>
              <TextField
                required
                id="outlined-required"
                label="Nama"
                placeholder="Siapa nama Anda?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                error={nameError}
                helperText={nameError ? "Mohon masukkan nama Anda" : ""}
              />
              <TextField
                required
                id="outlined-required"
                label="Email / Telepon"
                placeholder="Bagaimana saya bisa menghubungi Anda?"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                error={emailError}
                helperText={emailError ? "Mohon masukkan email atau nomor telepon" : ""}
              />
            </div>
            <TextField
              required
              id="outlined-multiline-static"
              label="Pesan"
              placeholder="Kirim pertanyaan atau tawaran kerja sama"
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
              }}
              error={messageError}
              helperText={messageError ? "Mohon masukkan pesan" : ""}
            />
            <Button variant="contained" endIcon={<SendIcon />} onClick={sendToWhatsApp}>
              Kirim
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
