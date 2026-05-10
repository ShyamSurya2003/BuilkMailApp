import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [loading, setLoading] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

  }, [darkMode]);

  const sendMail = async () => {

    if (!subject || !body || !recipients) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const emailList = recipients
      .split(",")
      .map(email => email.trim());

    try {

      const response = await axios.post(
        "http://localhost:5000/api/mail/send",
        {
          subject,
          body,
          recipients: emailList
        }
      );

      alert(response.data.message);

      setSubject("");
      setBody("");
      setRecipients("");

    } catch (error) {

      alert("Failed to Send Emails");
    }

    setLoading(false);
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition duration-300 flex items-center justify-center p-5">

      <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 w-full max-w-2xl transition duration-300">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold text-blue-600">
            Bulk Mail App
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
          >
            {
              darkMode
              ? "☀️ Light"
              : "🌙 Dark"
            }
          </button>

        </div>

        <div className="mb-5">

          <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">
            Subject
          </label>

          <input
            type="text"
            placeholder="Enter email subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-5">

          <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">
            Email Body
          </label>

          <textarea
            rows="6"
            placeholder="Enter email body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mb-6">

          <label className="block mb-2 font-semibold text-gray-700 dark:text-gray-200">
            Recipients
          </label>

          <textarea
            rows="4"
            placeholder="Enter emails separated by commas"
            value={recipients}
            onChange={(e) => setRecipients(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          onClick={sendMail}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-300"
        >
          {
            loading
            ? "Sending..."
            : "Send Emails"
          }
        </button>

      </div>

    </div>
  );
}

export default App;