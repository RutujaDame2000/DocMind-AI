import ollama


class LLM:

    def __init__(self):
        self.model = "llama3.2"
        self.temperature = 0

    def generate(self, prompt: str) -> str:
        try:
            response = ollama.chat(
                model=self.model,
                messages=[
                    {
                        "role": "user",
                        "content": prompt,
                    }
                ],
                options={
                    "temperature": self.temperature,
                },
            )

            return response["message"]["content"].strip()

        except Exception as e:
            raise RuntimeError(f"Failed to generate LLM response: {e}") from e