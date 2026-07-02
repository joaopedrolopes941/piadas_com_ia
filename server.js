import fastify from 'fastify'

const servidor = fastify()

import 'dotenv/config'

servidor.post('/piadas', async (request, reply) => {

    const prompt = request.body.prompt

    if(!prompt){
        return reply.status(400).send({
            error:'O campo prompt é obrigatório'})
    }

    const apiKey = process.env.groq_key
    console.log(apiKey);

    const url = 'https://api.groq.com/openai/v1/chat/completions'
    const options = {
        method: "POST",
        headers: {
            'Content-type': 'application/json',
            'Authorization': 'Bearer ' + apiKey
        },
        body: JSON.stringify(
        
{
  "model": "llama-3.3-70b-versatile",
  "messages": [{
      "role": "user",
      "content": "faça uma piada sobre programadores" + prompt
  }]
}

        )
    }

    const resposta = await fetch(url, options)
    const data = await resposta.json()

    reply.status(200).send({
        mensagem: data.choices[0].message.content
    })
})

servidor.listen({
    port: 3000
})