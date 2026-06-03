import Fastify from 'fastify';


const server = Fastify({
      logger: true,
});

server.get('/', async (request, reply) => {
      return { 
            message: 'Server criado com Fastify!' 
      };
});

const start = async () => {
  try {
      await server.listen({ 
            port: 3333
      });
      console.log('Server is running on http://localhost:3333');
      } catch (err) {
            console.error(err);
            process.exit(1);
      }
};

start();