const { Configuration, OpenAIApi } = require("openai");
require("dotenv").config();

module.exports = class openai {
  static configuration() {
    const configuration = new Configuration({
      apiKey: process.env.FLAGSHIPROUTER_API_KEY,
      basePath: "http://localhost:20128/v1",
    });

    return new OpenAIApi(configuration);
  }

  static textCompletion({ prompt }) {
    return {
      model: "gpt-6-astra",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 3500,
      temperature: 0.5,
      top_p: 1,
    };
  }
};
