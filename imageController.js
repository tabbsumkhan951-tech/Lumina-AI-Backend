// =======================================
// Image Controller
// =======================================

const generateImage = async (req, res) => {

    try {

        const { prompt } = req.body;

        if (!prompt) {

            return res.status(400).json({

                success: false,

                message: "Image prompt is required."

            });

        }

        console.log("Image Prompt:", prompt);

        return res.status(200).json({

            success: true,

            message: "Prompt received successfully.",

            prompt: prompt

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

module.exports = {

    generateImage

};