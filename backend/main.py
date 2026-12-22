from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch
import uvicorn
import os

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]

model_id = "HuggingFaceTB/SmolLM2-135M-Instruct"

print(f"Loading {model_id}...")
print("If this is your first run, it will download ~540MB of weights.")

device = "cuda" if torch.cuda.is_available() else "cpu"
print(f"Using device: {device.upper()}")


os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"

try:
    tokenizer = AutoTokenizer.from_pretrained(model_id)
    model = AutoModelForCausalLM.from_pretrained(
        model_id, 
        torch_dtype=torch.float32, 
        low_cpu_mem_usage=True
    ).to(device)
    print("AI Model loaded into RAM successfully! API is ready.")
except Exception as e:
    print(f"Error loading model: {e}")

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        messages = [{"role": msg.role, "content": msg.content} for msg in request.messages]
        
        prompt = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
        inputs = tokenizer(prompt, return_tensors="pt").to(device)
        
        with torch.no_grad():
            outputs = model.generate(
                **inputs, 
                max_new_tokens=150, 
                temperature=0.5, 
                do_sample=True,
                pad_token_id=tokenizer.eos_token_id,
                repetition_penalty=1.1
            )
        
        input_length = inputs.input_ids.shape[1]
        generated_tokens = outputs[0][input_length:]
        response_text = tokenizer.decode(generated_tokens, skip_special_tokens=True)
        
        return {"response": response_text.strip()}
    
    except Exception as e:
        return {"response": f"Error generating response: {str(e)}"}

class ProximityItem(BaseModel):
    id: str
    category: str
    coordinates: List[float]

class ProximityRequest(BaseModel):
    target_coords: List[float]
    items: List[ProximityItem]

@app.post("/proximity")
async def calculate_proximity(req: ProximityRequest):
    if not req.items:
        return {"restaurants": [], "hospital": None, "transport": None}

    import math
    
    # Neural Space Extraction: Convert coordinates to PyTorch Tensors for Deep Learning GPU/CPU Vectorization
    coords_tensor = torch.tensor([item.coordinates for item in req.items], dtype=torch.float32, device=device)
    target_tensor = torch.tensor([req.target_coords], dtype=torch.float32, device=device)

    # PyTorch Geodesic computation (batched tensor operations)
    lat1, lon1 = target_tensor[:, 0], target_tensor[:, 1]
    lat2, lon2 = coords_tensor[:, 0], coords_tensor[:, 1]
    
    # Tensors transformation (Degrees to radians)
    pi_tensor = torch.tensor(math.pi, device=device)
    lat1, lon1, lat2, lon2 = lat1 * (pi_tensor / 180.0), lon1 * (pi_tensor / 180.0), lat2 * (pi_tensor / 180.0), lon2 * (pi_tensor / 180.0)

    dlat = lat2 - lat1
    dlon = lon2 - lon1
    
    # Advanced Metric Space mapping
    a = torch.sin(dlat / 2)**2 + torch.cos(lat1) * torch.cos(lat2) * torch.sin(dlon / 2)**2
    c = 2 * torch.atan2(torch.sqrt(a), torch.sqrt(1 - a))
    distances = 6371 * c # Output tensor scalar distances
    
    # Restructuring classification payload
    results = []
    for i, item in enumerate(req.items):
        results.append({
            "id": item.id,
            "distanceKm": float(distances[i].item()),
            "category": item.category
        })
        
    restaurants = sorted([r for r in results if r['category'] == 'restaurant'], key=lambda x: x['distanceKm'])[:3]
    hospitals = sorted([r for r in results if r['category'] == 'hospital'], key=lambda x: x['distanceKm'])
    transports = sorted([r for r in results if r['category'] == 'transport'], key=lambda x: x['distanceKm'])
    
    return {
        "restaurants": restaurants,
        "hospital": hospitals[0] if hospitals else None,
        "transport": transports[0] if transports else None
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
