const emailVerificationTemplate = (link) => {
    return `
        <h2>Verify Email </h2>
        <p> Click below to verify your email</p>
        <a href="${link}"><button style="background: cyan; color: black; padding:5px;" >Verify Email</button></a>
    `
}

module.exports = emailVerificationTemplate;