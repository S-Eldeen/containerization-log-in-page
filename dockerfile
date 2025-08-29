# FROM nginx:alpine

# COPY . /usr/share/nginx/html

# EXPOSE 9090

# RUN sed -i 's/listen       80;/listen       9090;/g' /etc/nginx/conf.d/default.conf



#############################################################################################
# do this to make a node to do ssh server to connect with jenkins agent 

FROM nginx:alpine

# Install SSH server + bash + supervisor
RUN apk add --no-cache openssh bash supervisor \
    && ssh-keygen -A

# Create user jenkins with password
RUN adduser -D jenkins \
    && echo "jenkins:jenkinspass" | chpasswd

# Allow password login
RUN echo "PasswordAuthentication yes" >> /etc/ssh/sshd_config \
    && echo "PermitRootLogin no" >> /etc/ssh/sshd_config \
    && echo "AllowUsers jenkins" >> /etc/ssh/sshd_config

# Copy project files
COPY . /usr/share/nginx/html

# Add supervisor config
COPY supervisord.conf /etc/supervisord.conf

EXPOSE 9090 22

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
