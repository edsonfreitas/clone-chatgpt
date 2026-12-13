const inputPrompt = require("../models/input-prompt");
const openai = require("../configs/openai");

module.exports = {
  async sendText(req, res) {
    const openaiAPI = openai.configuration();
    const inputModel = new inputPrompt(req.body);

    try {
      const response = await openaiAPI.createChatCompletion(
        openai.textCompletion(inputModel),
      );

      return res.status(200).json({
        success: true,
        data: response.data.choices[0].message.content,
      });
    } catch (error) {
      console.error("Erro OpenRouter:", error.response?.data || error.message);

      return res.status(400).json({
        success: false,
        error: error.response ? error.response.data : error.message,
      });
    }
  },
};
