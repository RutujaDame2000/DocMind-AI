from app.ai.llm import LLM

llm = LLM()

answer = llm.generate(
    "Explain what is Artificial Intelligence in one paragraph."
)

print("=" * 50)
print(answer)
print("=" * 50)