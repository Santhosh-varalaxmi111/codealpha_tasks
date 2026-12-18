
import random
import re

responses = {
    "greeting": [
        "Hello! Welcome. How can I help you?",
        "Hi there! Nice to meet you.",
        "Hey! What can I do for you today?"
    ],

    "goodbye": [
        "Goodbye! Have a wonderful day!",
        "See you soon!",
        "Take care! Have a great day."
    ],

    "thanks": [
        "You're welcome!",
        "Happy to help!",
        "Anytime! Let me know if you need anything else."
    ],

    "name": [
        "I'm Nova, your AI chatbot.",
        "You can call me Nova!"
    ],

    "help": [
        "I can chat with you, answer basic questions and assist with simple queries.",
        "I'm here to help! Ask me about greetings, my name or general topics."
    ],

    "how_are_you": [
        "I'm doing great! Thanks for asking.",
        "I'm functioning perfectly. How are you?"
    ]
}


def get_response(user_input):

    text = user_input.lower().strip()

    if not text:
        return "Please enter a message."

    if re.search(r"\b(hello|hi|hey|good morning|good afternoon|good evening)\b", text):
        return random.choice(responses["greeting"])

    elif re.search(r"\b(bye|goodbye|see you)\b", text):
        return random.choice(responses["goodbye"])

    elif re.search(r"\b(thanks|thank you|thx)\b", text):
        return random.choice(responses["thanks"])

    elif re.search(r"\b(your name|who are you)\b", text):
        return random.choice(responses["name"])

    elif re.search(r"\b(help|what can you do)\b", text):
        return random.choice(responses["help"])

    elif re.search(r"\b(how are you)\b", text):
        return random.choice(responses["how_are_you"])

    else:
        return "I'm still learning! Could you please ask me something else?"


if __name__ == "__main__":

    print("Nova AI Chatbot")
    print("Type 'bye' to exit.")

    while True:

        user_message = input("You: ")

        reply = get_response(user_message)

        print("Nova:", reply)

        if user_message.lower().strip() in ["bye", "goodbye"]:
            break